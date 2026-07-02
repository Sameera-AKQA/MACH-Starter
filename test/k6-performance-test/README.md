# k6 Performance Tests (`@repo/k6-performance-test`)

Load and performance testing for the MACH Starter using [k6](https://grafana.com/docs/k6/latest/).
Covers **API** endpoints and **page-load journeys**, with the Grafana k6 **web
dashboard** + a shareable **HTML report** for presentation.

Implements [MB-136](https://akqa.atlassian.net/browse/MB-136): repo-backed k6
scripts, >=2 page journeys with think time and ramp, documented pass/fail
thresholds, and a saved baseline.

---

## Install k6

k6 is a standalone binary (not an npm package):

```bash
# macOS
brew install k6

# or Docker (no local install)
docker run --rm -i grafana/k6 run - < tests/smoke.ts
```

Docs: <https://grafana.com/docs/k6/latest/set-up/install-k6/>

> **TypeScript:** the scripts are written in TypeScript. k6 **v0.57+** transpiles
> `.ts` natively (no bundler/build step), so `k6 run tests/smoke.ts` just works.
> k6 only strips types at runtime — it does not type-check — so a separate
> `yarn typecheck` (`tsc --noEmit`, with `@types/k6`) is wired in for safety and
> runs as part of the repo-wide `yarn typecheck` (Turborepo).

---

## Configure the target

Targets are selected with `ENV` (default `uat`) and resolved from committed
profiles plus a local secret file.

1. Copy the secret template and add the Vercel bypass token (staging is a
   protected Vercel deployment):

   ```bash
   cd test/k6-performance-test
   cp .env.template .env
   # edit .env -> K6_VERCEL_PROTECTION_BYPASS=<contentful protection bypass secret>
   ```

2. URLs live in [`env-config/`](./env-config/README.md):

   | `ENV` | `BASE_URL` |
   | --- | --- |
   | `local` | `http://localhost:3000` |
   | `sit` | `https://akqa-mach-starter-contentful.vercel.app` |
   | `uat` (default) | `https://akqa-mach-starter-contentful.vercel.app` |
   | `prod` | _(set before use)_ |

**Precedence (highest first):** shell/CI env > `.env` > `env-config/<ENV>.env`.
Override anything ad hoc, e.g. `BASE_URL=http://localhost:3000 yarn test:smoke`.

---

## Run

From this package (`test/k6-performance-test`):

| Script | What it does |
| --- | --- |
| `yarn validate` | 1-VU smoke of every journey + API — confirms scripts load, bypass works, checks pass |
| `yarn test:smoke` | Same as `validate` (quick sanity run) |
| `yarn test:api` | API load against `/api/status` |
| `yarn test:baseline` | **Baseline** profile (~700/hr, 50 VU cap) |
| `yarn test:load` | Heavier load (~2x baseline) for headroom checks |
| `yarn test:local` | Smoke against `ENV=local` (`yarn dev`) |
| `yarn report` | Open the most recent HTML report |
| `yarn typecheck` | Type-check the scripts (`tsc --noEmit`) |
| `yarn clean` | Remove `results/` |

From the repo root, e.g.:

```bash
yarn workspace @repo/k6-performance-test validate
ENV=uat yarn workspace @repo/k6-performance-test test:baseline
```

While a test runs, the live dashboard is at **<http://127.0.0.1:5665>**. A
self-contained HTML report is written to `results/<test>/<test>-<env>-<ts>.html`.

---

## Journeys & API

| Type | Name | Steps |
| --- | --- | --- |
| Page | `browse-news` | `/` -> `/news` -> first article (scraped, or `NEWS_ARTICLE_PATH`) |
| Page | `contact` | `/` -> `/contact-us` |
| API | `api` | `GET /api/status` |

- Paths assume the **default locale** (served without a prefix). For another
  locale set `PATH_PREFIX` (e.g. `/es`).
- Page steps use randomized **think time** (`THINK_MIN`–`THINK_MAX`, default 2–5s).
- The baseline mixes journeys (`BROWSE_WEIGHT`, default 0.6) within a single
  arrival-rate scenario so the **50 VU cap is global**.
- Only **read-only** endpoints are load-tested. POST/side-effecting routes
  (forms enquiries, revalidate, publish/unpublish) are intentionally excluded.

---

## Throughput, ramp & thresholds

Defaults encode the ticket intent; all are env-overridable.

| Setting | Default | Env |
| --- | --- | --- |
| Arrival rate | 700 per `1h` | `RATE`, `TIME_UNIT` |
| VU cap | 50 | `MAX_VUS` |
| Pre-allocated VUs | 20 | `PRE_VUS` |
| Ramp up / hold / down | 2m / 5m / 1m | `RAMP_UP`, `HOLD`, `RAMP_DOWN` |

**Pass/fail thresholds** (k6 exits non-zero on breach):

| Metric | Threshold | Env |
| --- | --- | --- |
| Errors (`http_req_failed`) | `rate < 1%` | `MAX_ERROR_RATE` |
| Checks | `rate > 99%` | `MIN_CHECK_RATE` |
| Page latency (`page_duration`) | `p(95) < 2500ms` | `PAGE_P95_MS` |
| API latency (`api_duration`) | `p(95) < 800ms` | `API_P95_MS` |

Example — longer hold, stricter page budget:

```bash
HOLD=15m PAGE_P95_MS=2000 yarn test:baseline
```

---

## Layout

```
test/k6-performance-test/
├── env-config/        # committed BASE_URL/PATH_PREFIX profiles (local|sit|uat|prod)
├── lib/               # config, http (Vercel bypass), checks, thresholds, options (.ts)
├── tests/
│   ├── api/api.test.ts
│   ├── journeys/      # browse-news.ts, contact.ts (reusable journey fns)
│   ├── smoke.ts       # validation
│   ├── baseline.ts    # MB-136 baseline
│   └── load.ts        # stress/headroom
├── scripts/           # run-k6.sh, open-latest-report.sh
├── tsconfig.json      # extends @repo/typescript-config + @types/k6
└── results/           # run artifacts (gitignored except results/baseline/)
```

Relative imports between scripts must use the explicit `.ts` extension (e.g.
`import { getPage } from '../lib/http.ts'`) — this is how k6's module loader
resolves them at runtime.

---

## Extending later

Outputs are a single flag in `scripts/run-k6.sh`, so the same scripts can later
stream to **Grafana Cloud k6** (`k6 cloud` / `--out cloud`), **InfluxDB**, or
**Prometheus** without touching the test code. (Out of scope for now.)

---

## Saved baseline

The most recent agreed baseline run and its summary live in
[`results/baseline/BASELINE.md`](./results/baseline/BASELINE.md).

---

## Troubleshooting

| Symptom | Check |
| --- | --- |
| `k6 is not installed` | `brew install k6` (or use the Docker image) |
| `BASE_URL is empty` | Set it in `env-config/<ENV>.env` or export `BASE_URL` |
| 401/403 from staging | `K6_VERCEL_PROTECTION_BYPASS` missing/wrong in `.env` |
| `news-article` step skipped | No article link found; set `NEWS_ARTICLE_PATH` |
| Connection refused (local) | Start `yarn dev` first, or use `ENV=uat` |
