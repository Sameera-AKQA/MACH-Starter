# E2E testing in MACH Starter

How **`@repo/acceptance-test`** is structured: Playwright BDD, fixtures, multi-environment config, CMS matrix, axe, Lighthouse, and Chromatic Storybook visual tests.

Commands and env vars: [TestAutomation.md](./TestAutomation.md). Package scripts: [test/acceptance-test/README.md](../test/acceptance-test/README.md). Ticket: [MB-127](https://akqa.atlassian.net/browse/MB-127).

---

## How this differs from unit tests

Jest tests exercise code in isolation. E2E drives a **real browser** against a **running site** via `BASE_URL`. Tests never import Next or CMS modules.

---

## Folder layout

```
test/acceptance-test/
├── env-config/
├── features/
│   ├── Smoke/
│   ├── Journeys/
│   ├── accessibility/
│   ├── cms/
│   ├── Performance/
│   └── Storybook/
├── fixtures/
│   ├── index.ts
│   ├── base-page.ts
│   └── pages/
├── steps/
│   ├── common/hooks.ts
│   └── *.stepdefs.ts
├── utils/
├── support/
└── playwright.config.ts
```

Edit `.feature` files → `bddgen test` → `.features-gen/` (gitignored).

---

## Playwright projects

| Project | Scope |
| --- | --- |
| `acceptance-test-desktop` | BDD, not `@lighthouse` / `@storybook`, 1200×800 |
| `acceptance-test-mobile` | Same features, 375×667 |
| `lighthouse-test` | `@lighthouse` only, port 9222 |
| `storybook-desktop` / `storybook-mobile` | `@storybook` + Chromatic |

---

## Coverage

### Smoke & journeys

- **`features/Smoke/home.feature`** — `/` + main landmark
- **`features/Journeys/journeys.feature`** — header search → results

### Accessibility

- **`features/accessibility/home.feature`** — axe on `<main>` (`steps/accessibility.stepdefs.ts`)

### CMS matrix

- **`features/cms/cms-deployments.feature`** — `@cms-contentful`, `@cms-contentstack`, `@cms-kontent`

### Performance

- **`features/Performance/home-lighthouse.feature`** — `@lighthouse` + Gherkin score table (`playwright-lighthouse`)

### Storybook / Chromatic

- **`features/Storybook/storybook.feature`** — component iframe URLs + `takeSnapshot()`

---

## Writing a BDD scenario

1. Add a `.feature` under `features/`.
2. Implement steps in `steps/*.stepdefs.ts` using fixtures:

```typescript
import { Given, Then } from '../fixtures'

Given('I open path {string}', async ({ basePage }, pathParam: string) => {
  await basePage.goto(pathParam)
})
```

3. `yarn bddgen:test` then run the matching script.

See [playwright-bdd Playwright-style steps](https://vitalets.github.io/playwright-bdd/#/writing-steps/playwright-style).

---

## Environment

- **`ENV=local|sit|uat|prod`** loads `env-config/{ENV}.env`
- Shell **`BASE_URL`** overrides env-config (CI pattern)
- App still needs `apps/web/.env.local` for CMS/Algolia when running locally

---

## Which command runs what

| Script | What runs |
| --- | --- |
| `test:e2e:core` | Smoke + journeys (desktop) |
| `test:e2e:a11y` | axe (desktop + mobile) |
| `test:e2e:ci:acceptance` / `test:e2e:ci:lighthouse` | PR subset (parallel in Bitbucket; sequential via `test:e2e:ci` locally) |
| `test:e2e:performance` | Lighthouse BDD |
| `test:local:visual` | Storybook + Chromatic (skips without token) |
| `test:e2e:nightly` | All projects |

---

## Extending the suite

- **New journey** — feature + stepdefs; reuse `basePage` / `homePage`
- **New axe check** — tag `@accessibility`
- **Storybook / Chromatic** — regenerate all rows from `index.json`: `yarn workspace @repo/acceptance-test generate:storybook-feature` (requires `yarn dev:storybook`)
