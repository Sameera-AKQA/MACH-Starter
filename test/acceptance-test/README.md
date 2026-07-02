# @repo/acceptance-test — Playwright · BDD (Gherkin) · axe · Lighthouse · Chromatic

This package provides Playwright BDD with fixtures, `env-config/`, desktop and mobile projects, axe accessibility checks, CMS matrix tags, Lighthouse budgets, and Chromatic Storybook visual tests.

**Docs:** [docs/E2ETestingGuide.md](../../docs/E2ETestingGuide.md) · [docs/TestAutomation.md](../../docs/TestAutomation.md)

---

## Folder structure

```
test/acceptance-test/
├── env-config/           # local.env | sit.env | uat.env | prod.env (BASE_URL, STORYBOOK_BASE_URL)
├── features/
│   ├── Smoke/
│   ├── Journeys/
│   ├── accessibility/
│   ├── cms/
│   ├── Performance/      # @lighthouse
│   └── Storybook/        # @storybook + Chromatic
├── fixtures/
│   ├── index.ts          # mergeTests + page fixtures + BDD Given/When/Then
│   ├── base-page.ts
│   └── pages/
├── steps/
│   ├── common/hooks.ts
│   └── *.stepdefs.ts
├── utils/env.ts
├── support/              # routes, slug helpers
└── playwright.config.ts
```

Steps follow [playwright-bdd Playwright-style](https://vitalets.github.io/playwright-bdd/#/writing-steps/playwright-style): import `{ Given, When, Then }` from `fixtures/`, not `@playwright/test` directly.

---

## Prerequisites

- Node/Yarn (repo **Volta** pin).
- **VS Code:** [Cucumber](https://marketplace.visualstudio.com/items?itemName=alexkrechik.cucumberautocomplete) for `.feature` syntax.
- Chromium: **`yarn playwright:install`** from repo root.
- Running app: **`yarn dev`** with `ENV=local`, or **`PLAYWRIGHT_START_WEBSERVER=true`** (see `.env.template`).

---

## Quick start

```bash
# From repo root
yarn playwright:install
yarn dev   # in another terminal

cd test/acceptance-test
cp .env.template .env   # optional secrets
yarn test:e2e:core     # smoke + journeys (desktop)
yarn test:e2e:a11y     # axe (desktop + mobile)
yarn report            # open HTML report
```

### Environment profiles

| Command | Profile |
| --- | --- |
| `yarn test:local` / `test:e2e:core` | `ENV=local` → `env-config/local.env` |
| `yarn test:sit` | `ENV=sit` → `env-config/sit.env` |
| `yarn test:uat` | `ENV=uat` |
| `yarn test:prod` | `ENV=prod` |
| `yarn watch:local` / `watch:sit` / `watch:uat` | Playwright UI mode |

`BASE_URL` set in the shell **overrides** values from `env-config/`.

**Bitbucket CI:** PRs auto-target Vercel **preview** deployments; `main` uses **production**. See [docs/TestAutomation.md — E2E target URLs](../../docs/TestAutomation.md#e2e-target-urls-preview-vs-production) for diagrams, required repository variables, and the Vercel wait flow.

---

## Environments guide

### Which environment should I use?

| Environment | Use when | Source file |
| --- | --- | --- |
| `local` | Running against your local app (`yarn dev`) | `env-config/local.env` |
| `sit` | System integration test (shared SIT deployments) | `env-config/sit.env` |
| `uat` | Running against shared UAT / preview deployments | `env-config/uat.env` |
| `prod` | Running against production smoke checks | `env-config/prod.env` |

### Resolution order (important)

1. **Bitbucket CI:** `scripts/ci/resolve-e2e-base-url.sh` sets `BASE_URL*` from branch (preview vs production), then `wait-for-vercel-deployment.sh` may replace it with the Vercel API deployment URL.
2. If `BASE_URL` is set in shell/CI, it wins over env-config (unless the Vercel wait step overrides it when `VERCEL_TOKEN` is set).
3. Else, `ENV` profile values are loaded from `env-config/{ENV}.env`.
4. For CMS matrix runs, `E2E_CMS_TARGET` picks `BASE_URL_CONTENTFUL` / `BASE_URL_CONTENTSTACK` / `BASE_URL_KONTENT`.
5. If nothing is set, fallback is `http://127.0.0.1:3000`.

### Core environment variables

| Variable | Purpose |
| --- | --- |
| `ENV` | Profile selector: `local` \| `sit` \| `uat` \| `prod` |
| `BASE_URL` | Override target origin for all tests |
| `BASE_URL_CONTENTFUL` / `BASE_URL_CONTENTSTACK` / `BASE_URL_KONTENT` | Per-CMS deployment URLs in the active profile |
| `E2E_CMS_TARGET` | `contentful` \| `contentstack` \| `kontent` for CMS matrix selection |
| `STORYBOOK_BASE_URL` | Storybook host for `@storybook` scenarios |
| `CHROMATIC_PROJECT_TOKEN` | Required for Chromatic upload (`test:*:visual`) |
| `E2E_VERCEL_PROTECTION_BYPASS_CONTENTFUL` / `_CONTENTSTACK` / `_KONTENT` | Per-CMS Vercel protection bypass token |
| `E2E_VERCEL_PROTECTION_BYPASS` / `VERCEL_AUTOMATION_BYPASS_SECRET` | Shared fallback bypass token |
| `VERCEL_TOKEN` / `VERCEL_TEAM_SLUG` | Bitbucket CI — deployment wait (not needed locally for Playwright) |
| `SKIP_LIGHTHOUSE_TESTS` | Skip Lighthouse BDD scenarios |
| `FORCE_LIGHTHOUSE_ON_LOCAL_DEV` | Force Lighthouse on localhost |
| `PLAYWRIGHT_START_WEBSERVER` | Start `next dev` automatically when `BASE_URL` is unset |
| `PLAYWRIGHT_WEB_SERVER_PORT` | Port for Playwright-managed web server (default `4173`) |

### Typical run examples

```bash
# Local app (default)
ENV=local yarn test:e2e:core

# Shared UAT deployment
ENV=uat yarn test:e2e:ci

# SIT (same variable set as uat.env — customize sit.env when SIT URLs differ)
yarn test:sit
yarn test:e2e:ci:sit

# CMS-specific leg (uses BASE_URL_* from active profile)
ENV=uat E2E_CMS_TARGET=contentstack yarn test:e2e:cms:contentstack
yarn test:e2e:cms:contentstack:sit

# Prod smoke with explicit URL override
ENV=prod BASE_URL=https://your-prod-url.example yarn test:e2e:core
```

Use `test/acceptance-test/.env.template` as the template for local setup.

---

## Scripts

| Script | Description |
| --- | --- |
| `yarn clean` | Remove reports, `.features-gen/`, artifacts |
| `yarn bddgen:test` | Regenerate BDD specs only |
| `yarn test:e2e` | Acceptance desktop + mobile (excludes `@lighthouse`, `@storybook`) |
| `yarn test:e2e:core` | Core journeys; excludes `@cms`, `@lighthouse`, `@storybook`, `@accessibility` |
| `yarn test:e2e:a11y` | `--grep '@accessibility'` |
| `yarn test:e2e:ci` | PR locally: `test:e2e:ci:acceptance` then `test:e2e:ci:lighthouse` |
| `yarn test:e2e:ci:acceptance` | PR acceptance (smoke, journeys, axe — same Playwright run) |
| `yarn test:e2e:ci:lighthouse` | PR Lighthouse `@lighthouse` only |
| `yarn test:e2e:cms:*` | CMS matrix greps |
| `yarn test:e2e:performance` | `lighthouse-test` BDD project |
| `yarn test:e2e:nightly` | All projects |
| `yarn test:local:visual` / `test:sit:visual` / `test:uat:visual` | Storybook + Chromatic (needs `CHROMATIC_PROJECT_TOKEN`) |
| `yarn chromatic` | Upload Playwright snapshots to Chromatic |
| `yarn lint` / `yarn typecheck` | Package QA |

---

## Chromatic / Storybook

1. Start Storybook: **`yarn dev:storybook`** (port **6006**).
2. Set **`CHROMATIC_PROJECT_TOKEN`** in `.env`.
3. Regenerate all story rows (optional): **`yarn generate:storybook-feature`** (reads `index.json` from running Storybook).
4. Run **`yarn test:local:visual`** (skips snapshot steps when token is unset).

---

## Reports

- Cucumber HTML: `cucumber-report.html`
- Playwright HTML: `playwright-report/html/`

Both are gitignored.
