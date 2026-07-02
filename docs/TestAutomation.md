# Test automation — Playwright · BDD · axe · Lighthouse · Chromatic

Operational guide for **`@repo/acceptance-test`** (`test/acceptance-test`).

**New to this setup?** Start with [E2ETestingGuide.md](./E2ETestingGuide.md). Package layout: `fixtures/`, `env-config/`, `features/`, and `*.stepdefs.ts` under [test/acceptance-test](../test/acceptance-test).

---

## Overview

| Piece | Role |
| --- | --- |
| **Playwright** | Browser automation; desktop + mobile BDD projects. |
| **playwright-bdd** | Gherkin under `features/`; **`bddgen test`** → `.features-gen/` (gitignored). |
| **Fixtures / page objects** | `fixtures/index.ts` — Playwright-style BDD steps with `basePage`, `homePage`, `storybookPage`. |
| **axe-core** | Accessibility in Gherkin (`@accessibility` / `@a11y`). |
| **Lighthouse** | BDD scenarios tagged `@lighthouse` via `playwright-lighthouse` (`lighthouse-test` project). |
| **Chromatic** | Storybook visual regression (`@storybook`, `test:*:visual`). |

Unit tests remain **Jest**; this package is **black-box** against `BASE_URL`.

---

## Repository layout

| Path | Purpose |
| --- | --- |
| `env-config/` | Committed profiles (`local.env`, `sit.env`, `uat.env`, `prod.env`) — see [env-config/README.md](../test/acceptance-test/env-config/README.md) |
| `features/Smoke/` | Home smoke |
| `features/Journeys/` | Header search journey |
| `features/accessibility/` | axe scenarios |
| `features/cms/` | `@cms-*` matrix |
| `features/Performance/` | `@lighthouse` |
| `features/Storybook/` | `@storybook` + Chromatic |
| `fixtures/` | Page objects + merged Chromatic/BDD test |
| `steps/*.stepdefs.ts` | Step definitions |
| `steps/common/hooks.ts` | `BeforeAll` loads `env-config/{ENV}.env` |
| `support/` | Slug/route helpers |

**Playwright projects:** `acceptance-test-desktop`, `acceptance-test-mobile`, `lighthouse-test`, `storybook-desktop`, `storybook-mobile`.

---

## Commands

```bash
yarn workspace @repo/acceptance-test bddgen:test
```

### From repository root

| Script | What it runs |
| --- | --- |
| `yarn test:e2e` | Acceptance desktop + mobile |
| `yarn test:e2e:ci` | PR locally: acceptance then Lighthouse (sequential) |
| `yarn test:e2e:ci:acceptance` | PR acceptance only — desktop + mobile (smoke, journeys, axe) |
| `yarn test:e2e:ci:lighthouse` | PR Lighthouse only (`lighthouse-test` project) |
| `yarn playwright:install` | Chromium + OS deps |

### From `@repo/acceptance-test`

| Script | What it runs |
| --- | --- |
| `test:local` / `test:sit` / `test:uat` / `test:prod` | Full BDD suite for `ENV` profile |
| `test:e2e:ci:sit` | PR-style suite against `sit.env` |
| `test:e2e:core` | Smoke + journeys (no cms/a11y/lighthouse/storybook) |
| `test:e2e:a11y` | `@accessibility` (desktop + mobile) |
| `test:e2e:cms:*` / `test:e2e:cms:*:sit` | CMS matrix greps (`uat` or `sit` profile) |
| `test:e2e:performance` | `lighthouse-test` project |
| `test:local:visual` / `test:sit:visual` / `test:uat:visual` | Storybook + Chromatic |
| `clean` / `report` / `watch:local` | Artifacts / HTML report / UI mode |

---

## Environment variables

| Variable | Purpose |
| --- | --- |
| `ENV` | `local` \| `sit` \| `uat` \| `prod` — loads `env-config/{ENV}.env` when keys unset |
| `BASE_URL` | Site origin (overrides env-config) |
| `BASE_URL_CONTENTFUL` / `BASE_URL_CONTENTSTACK` / `BASE_URL_KONTENT` | Per-CMS URLs in the active profile (`sit.env`, `uat.env`, etc.) |
| `E2E_CMS_TARGET` | `contentful` \| `contentstack` \| `kontent` — picks matching `BASE_URL_*` (takes precedence over `BASE_URL`) |
| `STORYBOOK_BASE_URL` | Storybook origin (default `http://127.0.0.1:6006`) |
| `CHROMATIC_PROJECT_TOKEN` | Required for Chromatic upload; scenarios skip when unset |
| `E2E_VERCEL_PROTECTION_BYPASS_CONTENTFUL` / `_CONTENTSTACK` / `_KONTENT` | Per-CMS Vercel Deployment Protection bypass secret |
| `E2E_VERCEL_PROTECTION_BYPASS` / `VERCEL_AUTOMATION_BYPASS_SECRET` | Optional shared fallback bypass secret |
| `VERCEL_TOKEN` / `VERCEL_TEAM_SLUG` | CI only — Vercel API deployment wait (see [Vercel deployment wait](#vercel-deployment-wait-ci)) |
| `E2E_VERCEL_WAIT_TIMEOUT_SEC` / `E2E_VERCEL_WAIT_POLL_SEC` | CI wait tuning (defaults 1200s / 15s) |
| `CI_SKIP_VERCEL_WAIT` | Set to `1` to skip Vercel wait in CI |
| `LIGHTHOUSE_MIN_BEST_PRACTICES_SCORE` | Override best-practices score floor (0–1) |
| `LIGHTHOUSE_MIN_SEO_SCORE` | Override SEO score floor (0–1) |
| `SKIP_LIGHTHOUSE_TESTS` | Skip `@lighthouse` scenarios |
| `FORCE_LIGHTHOUSE_ON_LOCAL_DEV` | Run Lighthouse on localhost |
| `PLAYWRIGHT_START_WEBSERVER` | Boot `next dev` when `BASE_URL` unset |
| `LIGHTHOUSE_MIN_*` | Override Lighthouse score floors (0–1, mapped to 0–100 in BDD) |

See [test/acceptance-test/.env.template](../test/acceptance-test/.env.template).

---

## Vercel protected deployments

Each CMS is deployed separately on Vercel with Deployment Protection enabled:

| CMS | URL (`env-config/uat.env` or `sit.env`) |
| --- | --- |
| Contentful | `https://akqa-mach-starter-contentful.vercel.app` |
| Contentstack | `https://akqa-mach-starter-contentstack.vercel.app` |
| Kontent.ai | `https://akqa-mach-starter-kontentai.vercel.app/es` |

### Which `BASE_URL`?

| Run | Target |
| --- | --- |
| **PR / feature branch (Bitbucket CI)** | Vercel **preview** for `BITBUCKET_COMMIT` (Contentful project by default). See [E2E target URLs (preview vs production)](#e2e-target-urls-preview-vs-production). |
| **`main` / `master` (Bitbucket CI)** | Vercel **production** URLs from `prod.env` / branch resolution. |
| **Local** (`test:e2e:core`, `test:local`) | `env-config/local.env` or `PLAYWRIGHT_START_WEBSERVER=true` |
| **SIT** (`test:sit`, `test:e2e:ci:sit`, `test:e2e:cms:*:sit`) | `env-config/sit.env` |
| **CMS matrix** (`test:e2e:cms:contentful`, etc.) | `E2E_CMS_TARGET` picks matching `BASE_URL_*` from the active profile. |

Shell / CI `BASE_URL` **overrides** env-config when set. In Bitbucket, leave `BASE_URL` **unset** so PRs auto-target previews (see below).

### Bypass token

1. In each Vercel project → **Settings → Deployment Protection → Protection Bypass for Automation**, copy a bypass secret (or use one shared secret if all projects share it).
2. Set locally in `test/acceptance-test/.env` (from `.env.template`):

   ```bash
   E2E_VERCEL_PROTECTION_BYPASS_CONTENTFUL=your-contentful-secret
   E2E_VERCEL_PROTECTION_BYPASS_CONTENTSTACK=your-contentstack-secret
   E2E_VERCEL_PROTECTION_BYPASS_KONTENT=your-kontent-secret
   ```

   Or use one shared value in CI / Vercel: `VERCEL_AUTOMATION_BYPASS_SECRET`.

3. Playwright sends `x-vercel-protection-bypass: <secret>` on every request (config + navigation + Lighthouse), selecting the token by `E2E_CMS_TARGET` (defaults to Contentful when unset).

Example — run Contentstack CMS check against UAT:

```bash
cd test/acceptance-test
cp .env.template .env   # add E2E_VERCEL_PROTECTION_BYPASS_CONTENTSTACK
yarn test:e2e:cms:contentstack
```

---

## Local workflow

1. `yarn install` && `yarn playwright:install`
2. `yarn env:use:<cms>` and `yarn dev` (or `PLAYWRIGHT_START_WEBSERVER=true`)
3. `yarn workspace @repo/acceptance-test test:e2e:core`
4. Chromatic: `yarn dev:storybook`, set token, `yarn workspace @repo/acceptance-test test:local:visual`

---

## E2E target URLs (preview vs production)

Bitbucket CI picks the Playwright target from the **git branch** and optional **repository variables**. Vercel builds three CMS projects on every push; PR E2E runs against the **Contentful preview** for the current commit (not production).

### When does E2E hit production vs preview?

| Condition | E2E target | `ENV` profile |
| --- | --- | --- |
| **PR** or push to a **feature branch** | Vercel **preview** for `BITBUCKET_COMMIT` | `uat` |
| Push to **`main`** or **`master`** | Vercel **production** (`*.vercel.app`) | `prod` |
| **`BASE_URL` set** in Bitbucket (any branch) | That fixed URL initially; see wait step below | varies |
| **Local** dev | `local.env` / `yarn dev` / `PLAYWRIGHT_START_WEBSERVER` | `local` |

Production URLs (Contentful example):

```text
https://akqa-mach-starter-contentful.vercel.app
```

Preview URLs come from the Vercel API when `VERCEL_TOKEN` is set (recommended):

```text
https://akqa-mach-starter-contentful-<deployment-id>-akqa-apac.vercel.app
```

Long branch names may also use a truncated `-git-<branch>-<hash>` hostname before the API replaces it with the deployment URL.

### How `BASE_URL` is chosen (decision flow)

```mermaid
flowchart TD
  Start[E2E step starts] --> Resolve["resolve-e2e-base-url.sh"]
  Resolve --> SetBase{BASE_URL already set in Bitbucket?}
  SetBase -->|Yes| KeepSet[Keep repository BASE_URL for initial log]
  SetBase -->|No| Branch{Branch main or master?}
  Branch -->|Yes| Prod["Production *.vercel.app"]
  Branch -->|No| Guess["Constructed preview hostname from BITBUCKET_BRANCH"]
  KeepSet --> Wait
  Prod --> Wait
  Guess --> Wait["wait-for-vercel-deployment.sh"]
  Wait --> Token{VERCEL_TOKEN set?}
  Token -->|Yes| API["Poll Vercel API until READY for BITBUCKET_COMMIT"]
  API --> Override["Replace BASE_URL with deployment URL from API"]
  Token -->|No| ProbeOnly[HTTP probe only — less reliable on PRs]
  Override --> Probe["HTTP probe with bypass cookie until 2xx"]
  ProbeOnly --> Probe
  Probe --> Playwright[Playwright BDD / axe / Lighthouse]
```

**Important:** If `BASE_URL` in Bitbucket still points at production **and** `VERCEL_TOKEN` is unset, PRs will test **production**. Remove `BASE_URL` from repository variables (recommended) or always keep `VERCEL_TOKEN` set so the API overrides to the correct preview.

### Scripts involved

| Script | Role |
| --- | --- |
| [`scripts/ci/resolve-e2e-base-url.sh`](../scripts/ci/resolve-e2e-base-url.sh) | Derives `BASE_URL*` from `BITBUCKET_BRANCH` + `BITBUCKET_REPO_SLUG` |
| [`scripts/ci/wait-for-vercel-deployment.sh`](../scripts/ci/wait-for-vercel-deployment.sh) | Waits for Vercel `READY`, sets real deployment URL, HTTP health check |
| [`scripts/ci/require-e2e-env.sh`](../scripts/ci/require-e2e-env.sh) | Orchestrates resolve + wait + bypass validation |
| [`test/acceptance-test/support/vercel-preview-url.ts`](../test/acceptance-test/support/vercel-preview-url.ts) | Same preview hostname logic inside Playwright (when `CI=true`) |

---

## Vercel deployment wait (CI)

There is **no separate Bitbucket step** for “preview ready”. The wait runs at the **start of each E2E step** (acceptance, Lighthouse, CMS matrix), inside `require-e2e-env.sh`, **before** Playwright installs browsers.

### What happens inside **E2E — Playwright · BDD · axe**

```mermaid
sequenceDiagram
  participant BB as Bitbucket step
  participant Resolve as resolve-e2e-base-url.sh
  participant Wait as wait-for-vercel-deployment.sh
  participant API as Vercel API
  participant Site as Preview deployment
  participant PW as Playwright

  BB->>Resolve: BITBUCKET_BRANCH, BITBUCKET_REPO_SLUG
  Resolve->>BB: BASE_URL (preview guess or production)
  BB->>Wait: BASE_URL, BITBUCKET_COMMIT, VERCEL_TOKEN
  Wait->>API: GET /v6/deployments?sha=commit
  API-->>Wait: state READY, deployment url
  Wait->>BB: export BASE_URL = real preview URL
  loop until 2xx or timeout
    Wait->>Site: HTTP GET with x-vercel-protection-bypass
    Site-->>Wait: 200
  end
  BB->>PW: yarn test:e2e:ci:acceptance
  PW->>Site: BDD scenarios
```

Typical log lines on a PR:

```text
E2E target (Vercel preview): https://akqa-mach-starter-contentful.vercel.app
Waiting for Vercel deployment (akqa-mach-starter-contentful) before E2E...
Vercel API: deployment READY at https://akqa-mach-starter-contentful-xxxxx-akqa-apac.vercel.app
Using Vercel deployment URL from API: https://...
HTTP probe: ... responded 200.
```

The first URL may show a repository `BASE_URL` or production hostname; the **API line** is the URL Playwright actually uses when `VERCEL_TOKEN` is set.

### Two different Vercel secrets

| Variable | Purpose | Where to create |
| --- | --- | --- |
| `E2E_VERCEL_PROTECTION_BYPASS_*` or `VERCEL_AUTOMATION_BYPASS_SECRET` | Lets Playwright **open** protected `*.vercel.app` sites (`x-vercel-protection-bypass` header) | Each Vercel project → Deployment Protection → Protection Bypass for Automation |
| `VERCEL_TOKEN` | Lets CI **query** deployment status and read the real preview URL | Vercel team → Settings → Tokens |

Optional: `VERCEL_TEAM_SLUG=akqa-apac` (or `VERCEL_TEAM_ID`) when using `VERCEL_TOKEN`.

Tuning: `E2E_VERCEL_WAIT_TIMEOUT_SEC` (default `1200`), `E2E_VERCEL_WAIT_POLL_SEC` (default `15`), `CI_SKIP_VERCEL_WAIT=1` to skip.

---

## CI (Bitbucket)

**Config:** [`bitbucket-pipelines.yml`](../bitbucket-pipelines.yml) at the repo root (unit tests plus E2E / Storybook / Chromatic steps).

### Bitbucket repository variables

| Variable | Required for | Notes |
| --- | --- | --- |
| `CHROMATIC_PROJECT_TOKEN` | Storybook build + visual shards + upload | **Fails** the pipeline when unset (no silent pass) |
| `CI_SKIP_CHROMATIC` | Optional opt-out | Set to `1` to skip Storybook/Chromatic while `CHROMATIC_PROJECT_TOKEN` is not wired yet |
| `E2E_VERCEL_PROTECTION_BYPASS_CONTENTFUL` or `VERCEL_AUTOMATION_BYPASS_SECRET` | E2E against protected Vercel | **Required** for `*.vercel.app` targets (pipeline fails fast) |
| `VERCEL_TOKEN` | PR preview wait + correct deployment URL | **Strongly recommended** — without it, CI guesses preview hostnames |
| `VERCEL_TEAM_SLUG` | With `VERCEL_TOKEN` | `akqa-apac` for this repo |
| `CI_SKIP_E2E` | Optional opt-out | Set to `1` to skip E2E/Lighthouse |
| `BASE_URL` | Optional override | **Leave unset** for auto preview/production resolution. If set to production, PRs hit prod unless `VERCEL_TOKEN` overrides |
| `CMS_*` / `NEXT_PUBLIC_CMS_*` | **Not** required for CI Storybook | CI uses `build:storybook:ci` (`generate:stubs`), not live CMS. Local `build:storybook` still uses `generate:dev` and needs `apps/web/.env.local` (e.g. `yarn env:pull` + `yarn env:use:contentstack`) |

**Bootstrap (before secrets exist):** set `CI_SKIP_E2E=1` and `CI_SKIP_CHROMATIC=1`. Remove once bypass tokens, `VERCEL_TOKEN`, and `CHROMATIC_PROJECT_TOKEN` are configured.

If Storybook build fails with Contentstack **422 Environment was not found**, the pipeline is calling **`build:storybook`** (live CMS) instead of **`build:storybook:ci`** (stubs). The default adapter when `CMS_PROVIDER` is unset is Contentstack, with `NEXT_PUBLIC_CMS_ENVIRONMENT` defaulting to `production` — without valid stack credentials that API call fails.

**PR / `main` pipeline order** (see [`scripts/ci/`](../scripts/ci/) for shared setup):

```mermaid
flowchart TD
  A[1. Test Pull Request — lint, typecheck, unit tests] --> B[2. E2E — Playwright BDD axe]
  B --> C[3. Parallel]
  C --> D[Lighthouse]
  C --> E[Storybook build static]
  E --> F[4. Parallel — four Storybook visual shards]
  F --> G[5. Chromatic upload]
```

1. **Test Pull Request** (or **Test main branch**) — lint, typecheck, unit tests (Vercel preview builds run in parallel on the same push)
2. **E2E — Playwright · BDD · axe** — resolve URL, wait for Vercel, then acceptance tests
3. **Parallel** — Lighthouse + Storybook static build
4. **Parallel** — four Storybook visual shards (`run-storybook-visual-ci.sh`, `STORYBOOK_CI_SKIP_CHROMATIC=1`)
5. **Chromatic — upload** — single `yarn chromatic` (fails if token set but shard archives are missing)

Storybook visual CI serves `apps/web/storybook-static` on **`http://127.0.0.1:4001`** via `yarn workspace web run serve:storybook` (copies `storybook.serve.json` → `storybook-static/serve.json` with **`cleanUrls: false`** so `/iframe.html?…` is not 301-redirected to `/iframe`). Do **not** use `yarn workspace web exec serve … -p 4001` — Yarn 1 does not forward `-p`/`-l`, so `serve` falls back to port **3000** and the `index.json` health check on **4001** times out. Shard scripts run Playwright with **`yarn exec -- playwright test …`** from `test/acceptance-test` (not bare `cross-env`/`playwright`, and not `yarn exec playwright` without `--` — Yarn 1 drops `--project`/`--shard` and runs acceptance + Lighthouse + Storybook against `BASE_URL`). Shell `STORYBOOK_BASE_URL` overrides the public Vercel URL from `uat.env` for shard steps.

E2E steps publish HTML reports and raw test output as artifacts (download and open locally — Bitbucket does not render them in-browser):

| Artifact path | Contents |
| --- | --- |
| `test/acceptance-test/playwright-report/html/index.html` | Playwright HTML report |
| `test/acceptance-test/cucumber-report.html` | Cucumber BDD HTML report |
| `test/acceptance-test/test-results/**` | JSON results, screenshots, traces, videos on retry |

**Custom pipeline — `nightly-cms-matrix`:** runs `test:e2e:cms:*` for Contentful, Contentstack, and Kontent in parallel. Schedule it in Bitbucket (**Pipelines → Schedules → New schedule** → custom: `nightly-cms-matrix`). Uses the same resolve/wait/bypass flow as PR E2E; on `main` targets production per CMS leg.

**Local equivalents**

- Full single-agent flow: `yarn workspace @repo/acceptance-test test:visual:ci` (`run-storybook-visual-ci-pipeline.sh`)
- One shard (debug): `run-storybook-visual-ci.sh --project=storybook-desktop --shard=1/2`

---

## Load testing (k6)

Separate package **`@repo/k6-performance-test`** ([test/k6-performance-test](../test/k6-performance-test)) covers **API** and **page-load** under load with [k6](https://grafana.com/docs/k6/latest/). It is independent of the Playwright suite. Full runbook: [test/k6-performance-test/README.md](../test/k6-performance-test/README.md).

| Piece | Role |
| --- | --- |
| Profiles | `tests/smoke.ts` (validate), `tests/baseline.ts` (~700/hr, 50 VU cap — MB-136), `tests/load.ts` (~2x), `tests/api/api.test.ts` |
| Journeys | `tests/journeys/browse-news.ts`, `tests/journeys/contact.ts` (think time + ramp) |
| Visualization | Grafana k6 **web dashboard** (live, `:5665`) + exported **HTML report** under `results/` |
| Env | `env-config/{local,sit,uat,prod}.env` (URLs) + `.env` (Vercel bypass token) — same pattern as acceptance-test |

```bash
brew install k6
cd test/k6-performance-test && cp .env.template .env   # add K6_VERCEL_PROTECTION_BYPASS
yarn workspace @repo/k6-performance-test validate       # quick smoke
yarn workspace @repo/k6-performance-test test:baseline  # baseline (HTML report)
```

Thresholds (overridable via env): errors `< 1%`, checks `> 99%`, page p95 `< 2500ms`, API p95 `< 800ms`. Saved baseline: [test/k6-performance-test/results/baseline/BASELINE.md](../test/k6-performance-test/results/baseline/BASELINE.md).

**CI (not per-PR):** custom pipeline `k6-load-baseline` (manual or scheduled) runs `scripts/ci/run-k6-baseline.sh` and publishes the HTML report as an artifact. Gated by `BASE_URL` + a Vercel bypass secret; set `CI_SKIP_K6=1` to opt out.

## Tags

| Tag | Use |
| --- | --- |
| `@accessibility` / `@a11y` | axe scenarios |
| `@cms`, `@cms-contentful`, … | CMS matrix |
| `@lighthouse` | `lighthouse-test` project only |
| `@storybook` | Chromatic / Storybook project only |
| `@smoke` | Home smoke |

---

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Stale steps | `yarn bddgen:test` |
| 401/403 | Vercel bypass env vars |
| PR E2E hits production | Remove Bitbucket `BASE_URL` or set `VERCEL_TOKEN` so API overrides to preview |
| E2E times out waiting for Vercel | Vercel build failed; check Vercel dashboard. Increase `E2E_VERCEL_WAIT_TIMEOUT_SEC` if builds are slow |
| Wrong preview URL | Set `VERCEL_TOKEN` + `VERCEL_TEAM_SLUG=akqa-apac` — do not rely on guessed hostnames alone |
| Connection refused | Start `yarn dev` or `PLAYWRIGHT_START_WEBSERVER=true` |
| Lighthouse skipped locally | Set `FORCE_LIGHTHOUSE_ON_LOCAL_DEV=true` or use remote `BASE_URL` |
| Chromatic skipped | Set `CHROMATIC_PROJECT_TOKEN`; run `yarn dev:storybook` |
