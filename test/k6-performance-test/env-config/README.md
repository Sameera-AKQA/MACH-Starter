# Environment profiles (`env-config/`)

Committed, **non-secret** environment profiles for the k6 load tests. They mirror
the pattern used by `@repo/acceptance-test`.

| File | Purpose |
| --- | --- |
| `local.env` | `ENV=local` — localhost (`yarn dev`) |
| `sit.env` | `ENV=sit` — shared integration deployment |
| `uat.env` | `ENV=uat` (default) — Contentful staging deployment |
| `prod.env` | `ENV=prod` — production origin (fill in before use) |

## How loading works

`scripts/run-k6.sh` loads variables in this precedence (highest wins):

1. **Shell / CI** env vars (e.g. `BASE_URL=… yarn test:baseline`).
2. **`.env`** — local secrets (copy from [`../.env.template`](../.env.template)). Gitignored.
3. **`env-config/<ENV>.env`** — committed defaults for the selected profile.

k6 exposes every OS environment variable through `__ENV`, so the scripts read
`__ENV.BASE_URL`, `__ENV.PATH_PREFIX`, threshold overrides, etc.

## Keys

| Key | Purpose |
| --- | --- |
| `BASE_URL` | Target origin (no trailing slash needed). |
| `PATH_PREFIX` | Locale path prefix (default empty — the default locale is served without a prefix; set `/es` etc. for others). |

Do **not** put secrets here. Tokens (Vercel bypass) live in `.env`.
