# Environment profiles (`env-config/`)

These files are **committed environment profiles**, not local secrets.

| File | Purpose |
| --- | --- |
| `local.env` | Default URLs when `ENV=local` (localhost) |
| `sit.env` | Shared SIT / integration deployment URLs |
| `uat.env` | UAT / preview URLs (often filled in CI via `BASE_URL`) |
| `prod.env` | Production smoke URLs |

## How loading works

1. Copy [`.env.template`](../.env.template) → `.env` for **secrets** (tokens, bypass keys). **Gitignore** `.env`.
2. On run, `load-env-profile.ts` loads `.env` then `env-config/{ENV}.env` (shell / CI vars win).

This matches the repo pattern elsewhere (e.g. `seed/kontent-ai/.env.template` for secrets, committed config for defaults).

## Should these be gitignored?

**No.** They hold **non-secret** deployment URLs for the MACH starter matrix. New clients can fork and update the same files.

Do **not** put API keys or bypass secrets here — use `.env` from `.env.template`.
