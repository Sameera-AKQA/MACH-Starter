# MACH Starter — Test Automation Knowledge Transfer

> **Audience:** Developers, testers, product/delivery leads
> **Duration:** 15–20 min session
> **Last updated:** 2026-06-04

---

## Table of Contents

1. [Framework Assessment](#1-framework-assessment)
2. [MACH Starter Automation Overview](#2-mach-starter-automation-overview)
3. [Architecture Deep-Dive](#3-architecture-deep-dive)
4. [Tool & Technology Summary](#4-tool--technology-summary)
5. [CI/CD Integration](#5-cicd-integration)
6. [Execution Flow](#6-execution-flow)
7. [Benefits by Role](#7-benefits-by-role)
8. [Presentation Outline](#8-presentation-outline-5-10-slides)

---

## 1. Framework Assessment

### What was understood correctly

| Your Point | Verdict |
| --- | --- |
| E2E testing of website endpoints using Playwright, configured across all CMS platforms | **Correct** — Playwright BDD tests run against Contentful, Contentstack, and Kontent.ai deployments via `E2E_CMS_TARGET` and per-CMS `BASE_URL_*` variables. |
| Smoke testing of CMS deployments | **Correct** — `@smoke` feature validates the page layout shell renders after deployment. |
| Accessibility testing using Axe Core | **Correct** — `@axe-core/playwright` scoped to `<main>`, filtering for `critical` and `serious` violations. |
| Component testing via Chromatic | **Correct** — Storybook stories are rendered by Playwright in desktop + mobile viewports, sharded 4-ways in CI, then uploaded to Chromatic for visual regression diffing. |
| Performance auditing using Lighthouse | **Correct** — `playwright-lighthouse` runs audits via Chrome DevTools Protocol with configurable score floors (performance, accessibility, best-practices, SEO ≥ 90). |
| Test reporting for each layer | **Correct** — Playwright HTML report, Cucumber BDD HTML report, Lighthouse HTML report attached as artifacts, and Chromatic visual dashboard. |
| K6 load testing at ~50 VUs | **Partially correct** — The VU *cap* is 50 (hard limit), but the arrival rate is ~700 iterations/hour using a *ramping-arrival-rate* (open) model. VU count floats dynamically; 50 is the ceiling, not a constant rate. |
| K6 performance reporting | **Correct** — Grafana k6 live web dashboard (`:5665`) during runs + self-contained HTML report saved to `results/`. |

### What was missed or implied

| Gap | Detail |
| --- | --- |
| **BDD / Gherkin layer** | Tests are written in Gherkin (`.feature` files) and executed via `playwright-bdd`. This is a deliberate architectural choice — test intent is expressed in business-readable scenarios, not raw code. Step definitions and page objects bridge BDD to Playwright. |
| **Multi-CMS matrix testing** | A dedicated `nightly-cms-matrix` custom pipeline runs E2E against all three CMS providers (Contentful, Contentstack, Kontent.ai) in parallel. This is not just "configured for CMS" — it is an automated nightly regression gate. |
| **Vercel Deployment Protection bypass** | Both Playwright and k6 inject `x-vercel-protection-bypass` headers to access protected staging deployments. This is a non-trivial cross-cutting concern with per-CMS token resolution and fallback chains. |
| **User journey testing** | The `features/Journeys/` suite exercises real navigation flows (header search → search results), not just page-load checks. This validates Algolia integration and dynamic UI. |
| **Page Object Model** | Fixtures follow a proper Page Object pattern: `BasePage` (navigation + bypass), `HomePage` (layout assertions), `StorybookPage` (Storybook iframe navigation). Playwright fixture injection provides these to BDD steps. |
| **Responsive testing** | Acceptance tests run in both desktop (1200×800) and mobile (375×667) viewports. Storybook visual tests also run in both viewports — totalling four CI shards. |
| **k6 journey-weighted mixing** | The baseline test does not just hit pages — it mixes journeys by weight (60% browse-news, 40% contact) within a single arrival-rate scenario, simulating realistic traffic patterns with think time. |
| **k6 API load testing** | A separate `api.test.ts` profile load-tests `GET /api/status` independently with its own thresholds (p95 < 800ms). |
| **k6 multi-profile strategy** | Four distinct profiles: smoke (1 VU validation), baseline (~700/hr), load (~2x stress), and API-only. Each is independently runnable and CI-triggerable. |
| **Saved baseline with documented observations** | A formal baseline document (`results/baseline/BASELINE.md`) records run parameters, results, pass/fail against thresholds, observations, and follow-up actions — establishing a performance contract. |
| **CI skip flags** | `CI_SKIP_E2E`, `CI_SKIP_CHROMATIC`, and `CI_SKIP_K6` allow graceful opt-out during early project bootstrap before URLs/tokens are configured. |
| **Storybook feature auto-generation** | The `storybook.feature` file (169 component scenarios) is *generated* from the running Storybook index, not manually maintained. Unstable stories are excluded via `chromatic-ignored-stories.mjs`. |
| **Cucumber reporter** | In addition to Playwright's HTML reporter, a Cucumber HTML report is generated, providing BDD-specific reporting with Gherkin scenario pass/fail. |
| **TypeScript-native k6** | k6 scripts are written in TypeScript and transpiled natively by k6 ≥0.57 — no webpack/bundler step. A separate `tsc --noEmit` is wired in for compile-time safety. |

---

## 2. MACH Starter Automation Overview

### What problems does this framework solve?

| Problem | How it is addressed |
| --- | --- |
| **CMS-agnostic confidence** | The same test suite validates deployments across Contentful, Contentstack, and Kontent.ai — ensuring any CMS can be plugged in without regression. |
| **Accessibility as a first-class requirement** | axe-core integration with severity filtering (critical + serious) ensures WCAG compliance is validated automatically, not left to manual audit. |
| **Visual drift** | Chromatic catches unintended CSS/component changes across 169+ stories in desktop and mobile before they reach production. |
| **Performance budgets** | Lighthouse enforces page-level quality gates (performance, a11y, SEO, best-practices ≥ 90). K6 enforces API and page latency SLAs under load. |
| **Deployment verification** | Smoke tests and E2E flows validate that protected Vercel deployments are healthy after every PR and merge. |
| **Cross-browser/device coverage** | Desktop and mobile viewport testing is automated — not manual. |
| **Repeatable load baselines** | k6 baselines provide a documented, reproducible performance contract that can be tracked over time. |

### Why these tools?

| Tool | Why |
| --- | --- |
| **Playwright** | Modern, fast, multi-browser. Native fixtures, parallelism, retries, video/trace capture. First-class BDD support via `playwright-bdd`. |
| **playwright-bdd** | Business-readable Gherkin scenarios bridge QA and product; step definitions reuse Playwright's full API. |
| **axe-core** | Industry-standard WCAG engine with programmable severity filtering and rule exclusion. |
| **Lighthouse** | Google's own audit engine for performance, a11y, SEO, best-practices — integrated directly into Playwright via `playwright-lighthouse`. |
| **Storybook + Chromatic** | Storybook isolates components for development; Chromatic adds pixel-level visual regression at scale with CI integration. |
| **k6** | Developer-centric load testing with JavaScript/TypeScript scripts, built-in thresholds, arrival-rate modelling, and Grafana dashboards. No JMeter XML. |

---

## 3. Architecture Deep-Dive

### Testing pyramid

```
                    ┌─────────────────┐
                    │   k6 Load Tests │  ← Performance / capacity (manual/scheduled)
                    │   (staging)      │
                    ├─────────────────┤
                    │   Lighthouse     │  ← Page quality audits (every PR)
                    ├─────────────────┤
                    │  E2E / BDD       │  ← User journeys + smoke + CMS matrix (every PR / nightly)
                    ├─────────────────┤
                    │  Accessibility   │  ← axe-core (every PR)
                    ├─────────────────┤
                    │ Visual Regression│  ← Chromatic snapshots (every PR)
                    ├─────────────────┤
                    │  Unit Tests      │  ← Jest (every PR, first gate)
                    └─────────────────┘
```

### Package structure

```
test/
├── acceptance-test/                 # @repo/acceptance-test
│   ├── features/                    # Gherkin BDD scenarios
│   │   ├── Smoke/                   #   @smoke — layout shell checks
│   │   ├── Journeys/                #   User journeys (search flow)
│   │   ├── accessibility/           #   @accessibility — axe-core
│   │   ├── cms/                     #   @cms — multi-CMS deployment checks
│   │   ├── Performance/             #   @lighthouse — Lighthouse audits
│   │   └── Storybook/               #   @storybook — auto-generated, 169+ component scenarios
│   ├── steps/                       # Step definitions (common, accessibility, performance, storybook, navigation)
│   │   └── common/hooks.ts          # BeforeAll: env-config loading
│   ├── fixtures/                    # Page Object Model (BasePage, HomePage, StorybookPage)
│   ├── support/                     # Route helpers, base-url resolution, chromatic trusted types
│   ├── utils/                       # Vercel bypass, env helpers
│   ├── scripts/                     # CI scripts (visual shard runner, storybook feature generator)
│   ├── env-config/                  # Per-environment profiles (local, sit, uat, prod)
│   └── playwright.config.ts         # 5 Playwright projects
│
├── k6-performance-test/             # @repo/k6-performance-test
│   ├── tests/
│   │   ├── smoke.ts                 # 1-VU validation of all journeys + API
│   │   ├── baseline.ts              # ~700/hr, 50 VU cap, weighted journey mix
│   │   ├── load.ts                  # ~2x baseline for headroom / stress
│   │   ├── api/api.test.ts          # API-only load test
│   │   └── journeys/               # Reusable journey functions
│   │       ├── browse-news.ts       # Home → News → Article (with HTML scraping)
│   │       └── contact.ts           # Home → Contact Us
│   ├── lib/                         # Shared utilities
│   │   ├── config.ts                # BASE_URL, think time, bypass headers, path builder
│   │   ├── http.ts                  # getPage/getApi with custom Trend metrics
│   │   ├── checks.ts               # checkPage/checkApi response validators
│   │   ├── options.ts               # rampingArrivalRate / sharedIterations scenario builders
│   │   └── thresholds.ts            # Pass/fail budgets (error rate, check rate, latency)
│   ├── env-config/                  # Per-environment URL profiles
│   ├── scripts/                     # run-k6.sh (env loader + dashboard + report)
│   └── results/baseline/            # Committed baseline runs + BASELINE.md
```

### Playwright projects

| Project | Viewport | What it runs | Tags |
| --- | --- | --- | --- |
| `acceptance-test-desktop` | 1200×800 | Smoke, journeys, accessibility, CMS | `not @lighthouse and not @storybook` |
| `acceptance-test-mobile` | 375×667 | Same as desktop | `not @lighthouse and not @storybook` |
| `lighthouse-test` | Desktop Chrome + DevTools | Lighthouse performance audits | `@lighthouse` |
| `storybook-desktop` | 1200×800 | Storybook component snapshots | `@storybook` |
| `storybook-mobile` | 375×667 | Storybook component snapshots | `@storybook` |

### k6 test profiles

| Profile | Executor | Rate | VU Cap | Duration | Purpose |
| --- | --- | --- | --- | --- | --- |
| `smoke` | shared-iterations | 1 VU, 1 iter each | 1 | ≤2m | Validate scripts work, bypass works, checks pass |
| `baseline` | ramping-arrival-rate | 700/hr | 50 | 2m↑ + 5m hold + 1m↓ | Documented performance baseline (MB-136) |
| `load` | ramping-arrival-rate | ~1400/hr (2x) | 50 | 2m↑ + 3m peak + 5m hold + 1m↓ | Stress / headroom validation |
| `api` | ramping-arrival-rate | 700/hr | 50 | 2m↑ + 5m hold + 1m↓ | API-only load test |

### k6 pass/fail thresholds

| Metric | Budget | Env Override |
| --- | --- | --- |
| Error rate (`http_req_failed`) | < 1% | `MAX_ERROR_RATE` |
| Check pass rate | > 99% | `MIN_CHECK_RATE` |
| Page latency p95 (`page_duration`) | < 2500ms | `PAGE_P95_MS` |
| API latency p95 (`api_duration`) | < 800ms | `API_P95_MS` |

---

## 4. Tool & Technology Summary

### Playwright

| Aspect | Detail |
| --- | --- |
| **Purpose** | Browser automation and test orchestration |
| **What it tests** | Page rendering, navigation, interactive flows, form validation, search integration |
| **When it runs** | Every PR (acceptance desktop + mobile), every merge to main, nightly CMS matrix |
| **Key outputs** | Playwright HTML report, Cucumber BDD HTML report, screenshots (every test), video + trace (on first retry) |
| **Value** | Fast, reliable cross-viewport E2E testing with automatic retry, parallelism, and rich failure diagnostics |

### playwright-bdd

| Aspect | Detail |
| --- | --- |
| **Purpose** | Gherkin (BDD) test authoring on top of Playwright |
| **What it tests** | Same as Playwright, but scenarios are written in `.feature` files using Given/When/Then syntax |
| **When it runs** | `bddgen test` is always run before test execution to generate Playwright test files from `.feature` files |
| **Key outputs** | `.features-gen/` directory (gitignored) containing generated test code; Cucumber HTML report |
| **Value** | Business-readable test specifications; shared language between QA, dev, and product; test intent separated from implementation |

### Axe Core (`@axe-core/playwright`)

| Aspect | Detail |
| --- | --- |
| **Purpose** | Automated WCAG accessibility validation |
| **What it tests** | DOM accessibility violations in `<main>` region, filtered for `critical` and `serious` impact |
| **When it runs** | Every PR as part of the acceptance test suite (`@accessibility` tag) |
| **Key outputs** | Pass/fail in Playwright report; violation details with affected elements and fix suggestions |
| **Value** | Catches accessibility regressions (missing labels, landmark issues, ARIA violations) before they reach production; enables a "shift-left" a11y strategy |
| **Config** | `color-contrast` rule disabled (requires visual design review); scoped to `<main>` to avoid false positives from third-party widgets |

### Storybook

| Aspect | Detail |
| --- | --- |
| **Purpose** | Isolated component development and documentation |
| **What it tests** | Individual UI components in isolation (atoms, molecules, organisms, templates) |
| **When it runs** | During development (live `yarn dev:storybook`); built statically in CI (`build:storybook:ci` using stubs, no live CMS) |
| **Key outputs** | Static `storybook-static/` bundle served in CI on `127.0.0.1:4001` |
| **Value** | Component-level development, documentation, and the foundation for visual regression testing |

### Chromatic

| Aspect | Detail |
| --- | --- |
| **Purpose** | Visual regression testing and component review |
| **What it tests** | Pixel-level visual changes across 169+ component stories, in desktop and mobile viewports |
| **When it runs** | Every PR — 4 sharded Playwright runs capture snapshots, then a single Chromatic upload compares against the baseline |
| **Key outputs** | Chromatic dashboard with visual diffs, approval workflow, component change history |
| **Value** | Catches unintended CSS changes, layout shifts, and visual regressions that functional tests cannot detect; provides a review/approval workflow for design changes |

### Lighthouse (`playwright-lighthouse`)

| Aspect | Detail |
| --- | --- |
| **Purpose** | Automated page quality auditing |
| **What it tests** | Performance, accessibility, best-practices, SEO — each scored 0–100 |
| **When it runs** | Every PR (against remote staging); skipped on localhost unless `FORCE_LIGHTHOUSE_ON_LOCAL_DEV=true` |
| **Key outputs** | Lighthouse HTML report, DevTools log (gzipped), trace (gzipped) — all attached to the Playwright test result |
| **Value** | Enforces page quality budgets (≥90 across all categories by default); catches performance regressions (large bundles, render-blocking resources, missing meta tags) |
| **Config** | Desktop form factor, custom throttling, score thresholds overridable via env vars; `uses-http2` and `bf-cache` audits skipped |

### k6

| Aspect | Detail |
| --- | --- |
| **Purpose** | Load and performance testing |
| **What it tests** | Page response times and API latency under realistic concurrent load |
| **When it runs** | Manually or on schedule via Bitbucket custom pipeline `k6-load-baseline` (not per-PR) |
| **Key outputs** | Live Grafana web dashboard (`:5665`), self-contained HTML report, pass/fail exit code based on thresholds |
| **Value** | Validates the platform can handle expected traffic; establishes and tracks performance baselines; developer-friendly TypeScript scripts (no GUI tools); open model (arrival-rate) simulates real user patterns |

### Reporting tools

| Report | Tool | Format | When generated |
| --- | --- | --- | --- |
| Playwright HTML | Playwright built-in | `playwright-report/html/index.html` | Every test run |
| Cucumber BDD HTML | `playwright-bdd` + `cucumberReporter` | `cucumber-report.html` | Every test run |
| Lighthouse HTML | `lighthouse` ReportGenerator | Attached to test result | Each `@lighthouse` scenario |
| Chromatic dashboard | Chromatic cloud | Web UI | After Chromatic upload step |
| k6 HTML report | Grafana k6 web dashboard export | `results/<test>/<test>-<env>-<ts>.html` | Every k6 run |
| k6 live dashboard | Grafana k6 web dashboard | `http://127.0.0.1:5665` | During k6 run |

### CI/CD integration components

| Component | Role |
| --- | --- |
| `bitbucket-pipelines.yml` | Orchestrates all test stages (unit → E2E → Lighthouse → Storybook build → visual shards → Chromatic upload) |
| `scripts/ci/bitbucket-setup.sh` | Shared CI setup (Node, Yarn, Playwright browsers, caching) |
| `scripts/ci/run-e2e-acceptance.sh` | Runs acceptance E2E tests in CI |
| `scripts/ci/run-e2e-lighthouse.sh` | Runs Lighthouse tests in CI |
| `scripts/ci/run-storybook-build.sh` | Builds static Storybook (`build:storybook:ci`) and generates BDD tests |
| `scripts/ci/run-storybook-visual-shard.sh` | Runs one Storybook visual shard (project + shard index) |
| `scripts/ci/chromatic-upload.sh` | Uploads snapshot archives to Chromatic |
| `scripts/ci/run-cms-e2e.sh` | Runs CMS-specific E2E tests (for nightly matrix) |
| `scripts/ci/run-k6-baseline.sh` | Installs k6 binary, runs specified profile (baseline/smoke/load/api) |
| `env-config/` (both packages) | Committed per-environment profiles (local, sit, uat, prod) with BASE_URL and Vercel bypass tokens |

---

## 5. CI/CD Integration

### Pipeline stages (PR and main branch)

```
┌─────────────────────────────────────────────────────────────┐
│  Stage 1: Unit Tests (sequential, gate)                     │
│  lint:monorepo → format → typecheck → lint → test (Jest)    │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│  Stage 2: E2E Acceptance (sequential, gate)                 │
│  Playwright BDD: smoke + journeys + axe (desktop + mobile)  │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│  Stage 3: Parallel                                          │
│  ┌─────────────────────┐  ┌──────────────────────────┐      │
│  │ Lighthouse (soft)   │  │ Storybook build (static) │      │
│  │ on-fail: ignore     │  │ + bddgen:test            │      │
│  └─────────────────────┘  └──────────────────────────┘      │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│  Stage 4: Parallel — 4 Storybook Visual Shards              │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐       │
│  │Desktop 1 │ │Desktop 2 │ │Mobile 1  │ │Mobile 2  │       │
│  │  /2      │ │  /2      │ │  /2      │ │  /2      │       │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘       │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│  Stage 5: Chromatic Upload (soft)                           │
│  Single upload of all shard archives; on-fail: ignore       │
└─────────────────────────────────────────────────────────────┘
```

### Custom pipelines (manual / scheduled)

| Pipeline | Trigger | What it does |
| --- | --- | --- |
| `nightly-cms-matrix` | Schedule or manual | Runs E2E against Contentful, Contentstack, Kontent.ai in parallel |
| `k6-load-baseline` | Manual or schedule | Runs k6 baseline (or smoke/load/api) and publishes HTML report as artifact |

### Quality gates

| Gate | Blocks PR? | Mechanism |
| --- | --- | --- |
| Lint + format + typecheck | Yes | Non-zero exit code |
| Unit tests (Jest) | Yes | Non-zero exit code |
| E2E acceptance | Yes | Playwright exit code (1 retry in CI) |
| Lighthouse | **No** (soft) | `on-fail: ignore` — informational but tracked |
| Storybook visual shards | Yes | Non-zero exit from Playwright |
| Chromatic upload | **No** (soft) | `on-fail: ignore` — visual review in Chromatic dashboard |
| k6 load test | **No** (not per-PR) | k6 exit code based on threshold breach; manual pipeline |

---

## 6. Execution Flow

### Local development workflow

```bash
# 1. Setup
yarn install && yarn playwright:install

# 2. Start the app
yarn env:use:contentful && yarn dev

# 3. Run core E2E (smoke + journeys, no CMS/a11y/lighthouse/storybook)
yarn workspace @repo/acceptance-test test:e2e:core

# 4. Run accessibility
yarn workspace @repo/acceptance-test test:e2e:a11y

# 5. Run Lighthouse (requires remote URL or FORCE_LIGHTHOUSE_ON_LOCAL_DEV=true)
yarn workspace @repo/acceptance-test test:e2e:performance

# 6. Run Storybook visual
yarn dev:storybook   # in another terminal
CHROMATIC_PROJECT_TOKEN=xxx yarn workspace @repo/acceptance-test test:local:visual

# 7. Run k6 smoke
cd test/k6-performance-test && cp .env.template .env  # add bypass token
yarn validate

# 8. Run k6 baseline
yarn test:baseline
```

### CI execution order

1. **Unit gate:** lint → format → typecheck → Jest
2. **E2E gate:** BDD acceptance (smoke, journeys, axe) desktop + mobile
3. **Parallel:** Lighthouse (soft) + Storybook build
4. **Parallel:** 4 Storybook visual shards (desktop 1/2, 2/2, mobile 1/2, 2/2)
5. **Chromatic upload** (soft)
6. **Nightly (optional):** CMS matrix (Contentful + Contentstack + Kontent.ai in parallel)
7. **On-demand:** k6 load baseline

---

## 7. Benefits by Role

### For developers

- **Fast feedback:** Failing tests caught before code review begins.
- **BDD scenarios as specs:** Feature files describe what the system should do, not how tests work.
- **Component isolation:** Storybook + Chromatic validate UI changes without deploying the full app.
- **TypeScript everywhere:** Both Playwright and k6 tests are TypeScript — one language, one toolchain.
- **Rich diagnostics:** Screenshots on every test, video + trace on retry, Lighthouse reports with DevTools logs.

### For testers / QA

- **Shift-left accessibility:** axe-core runs on every PR — a11y issues are caught before manual testing.
- **Visual regression at scale:** 169+ components × 2 viewports = 338+ visual snapshots per PR.
- **BDD authoring:** New scenarios can be written in plain Gherkin; step definitions handle the complexity.
- **Environment flexibility:** Same suite runs against local, SIT, UAT, or production with a single `ENV=` switch.
- **Performance baselines:** Documented k6 baselines provide objective, repeatable performance evidence.

### For product / delivery

- **Deployment confidence:** Every merge is validated for functional correctness, accessibility, visual fidelity, and performance.
- **Multi-CMS assurance:** Nightly matrix testing proves CMS-agnosticism isn't just architectural — it's tested.
- **Quality dashboards:** Chromatic provides visual review UI; Lighthouse scores are tracked; k6 reports are shareable HTML.
- **Reduced manual regression cost:** Automated coverage handles the repetitive verification; manual testing focuses on exploratory work.
- **Skip flags for bootstrapping:** `CI_SKIP_E2E` / `CI_SKIP_CHROMATIC` / `CI_SKIP_K6` allow teams to adopt incrementally.

---

## 8. Presentation Outline (5–10 Slides)

### Slide 1: Title & Context

**MACH Starter Test Automation Framework**
- What: Comprehensive, multi-layered automation for MACH architecture
- Why: CMS-agnostic quality assurance at every stage of delivery
- Scope: Unit → E2E → Accessibility → Visual → Performance → Load

---

### Slide 2: The Testing Pyramid

Visual showing all layers from bottom to top:
- **Unit Tests (Jest)** — Component logic, utilities, adapters
- **Visual Regression (Chromatic)** — 169+ component stories, desktop + mobile
- **Accessibility (axe-core)** — WCAG compliance in `<main>`, critical + serious
- **E2E / BDD (Playwright)** — Smoke, user journeys, CMS deployment checks
- **Page Quality (Lighthouse)** — Performance, a11y, SEO, best-practices ≥ 90
- **Load Testing (k6)** — 700/hr baseline, 50 VU cap, latency SLAs

Key message: *Every layer catches different defects. Together they form a safety net.*

---

### Slide 3: Acceptance Test Architecture

- **BDD with Gherkin:** Business-readable `.feature` files
- **5 Playwright projects:** acceptance-desktop, acceptance-mobile, lighthouse, storybook-desktop, storybook-mobile
- **Page Object Model:** BasePage → HomePage / StorybookPage
- **Tag-driven execution:** `@smoke`, `@accessibility`, `@lighthouse`, `@storybook`, `@cms-*`
- **Environment profiles:** local / sit / uat / prod with Vercel bypass

Diagram: Feature → Steps → Page Objects → Playwright → Browser → Deployed App

---

### Slide 4: Multi-CMS Quality Assurance

- Three CMS platforms: Contentful, Contentstack, Kontent.ai
- Each has its own Vercel deployment with protection bypass
- Nightly matrix pipeline tests all three in parallel
- Per-CMS tags (`@cms-contentful`, `@cms-contentstack`, `@cms-kontent`)
- Proves CMS-agnosticism is tested, not just designed

---

### Slide 5: Accessibility & Lighthouse

**Accessibility (axe-core):**
- Scoped to `<main>` landmark
- Filters for `critical` and `serious` violations
- Runs on every PR (blocks merge)

**Lighthouse:**
- Scores: Performance, Accessibility, Best-Practices, SEO ≥ 90
- Runs via Chrome DevTools Protocol in Playwright
- Lighthouse HTML + trace + DevTools log attached to test results
- Soft gate (informational, `on-fail: ignore`)

---

### Slide 6: Visual Regression with Chromatic

- Auto-generated Storybook feature file (169+ scenarios)
- Playwright captures snapshots in desktop + mobile viewports
- 4 CI shards for parallelism
- Single Chromatic upload for pixel-level diff comparison
- Approval workflow for intentional visual changes
- Catches CSS regressions that functional tests miss

---

### Slide 7: k6 Performance Testing

- **TypeScript-native** — no bundler, scripts as code
- **4 profiles:** Smoke (validate), Baseline (700/hr), Load (2x), API
- **Realistic journeys:** browse-news (60%), contact (40%), with think time
- **Open model:** ramping-arrival-rate — simulates real user patterns
- **Thresholds:** errors <1%, checks >99%, page p95 <2.5s, API p95 <800ms
- **Reporting:** Live Grafana dashboard + HTML report
- **Baseline documented** in `BASELINE.md` with observations + follow-ups

---

### Slide 8: CI/CD Pipeline Flow

Visual of the Bitbucket pipeline:
1. Unit tests (gate)
2. E2E acceptance (gate)
3. Lighthouse + Storybook build (parallel)
4. 4 visual shards (parallel)
5. Chromatic upload (soft)
6. Nightly CMS matrix (scheduled)
7. k6 load baseline (on-demand)

Key metrics: ~2x containers, browser caching, artifact passing between stages

---

### Slide 9: Environment & Configuration

- `env-config/` profiles: local, sit, uat, prod (both packages)
- Vercel Deployment Protection bypass (per-CMS tokens)
- All thresholds/budgets overridable via environment variables
- CI skip flags for gradual adoption
- Same framework, any environment, any CMS

---

### Slide 10: Key Takeaways & Next Steps

**What's new:**
- BDD (Gherkin) on Playwright — not raw test code
- Automated accessibility + Lighthouse quality gates
- Visual regression at component scale (Chromatic)
- k6 load testing with TypeScript, documented baselines
- Multi-CMS nightly regression matrix

**Next steps:**
- Wire `CHROMATIC_PROJECT_TOKEN` and `BASE_URL` in Bitbucket
- Remove `CI_SKIP_*` flags once tokens are configured
- Expand journey coverage (add more user flows)
- Add API endpoints to k6 as they are built
- Schedule nightly CMS matrix and periodic k6 baselines
- Consider k6 Cloud / InfluxDB / Prometheus for trend tracking

---

## Quick Reference: Key Commands

| Task | Command |
| --- | --- |
| Run core E2E | `yarn workspace @repo/acceptance-test test:e2e:core` |
| Run accessibility | `yarn workspace @repo/acceptance-test test:e2e:a11y` |
| Run Lighthouse | `yarn workspace @repo/acceptance-test test:e2e:performance` |
| Run visual (local) | `yarn workspace @repo/acceptance-test test:local:visual` |
| Run CMS matrix (single) | `yarn workspace @repo/acceptance-test test:e2e:cms:contentful` |
| Validate k6 scripts | `yarn workspace @repo/k6-performance-test validate` |
| Run k6 baseline | `yarn workspace @repo/k6-performance-test test:baseline` |
| Run k6 load | `yarn workspace @repo/k6-performance-test test:load` |
| Open Playwright report | `yarn workspace @repo/acceptance-test report` |
| Open k6 report | `yarn workspace @repo/k6-performance-test report` |
| Regenerate BDD tests | `yarn workspace @repo/acceptance-test bddgen:test` |
| Regenerate Storybook feature | `yarn workspace @repo/acceptance-test generate:storybook-feature` |

---

## Appendix: New Concepts Introduced

| Concept | What it means |
| --- | --- |
| **playwright-bdd** | Gherkin-first test authoring that generates Playwright test files via `bddgen`. No manual test file maintenance. |
| **Tag-driven project routing** | Playwright projects are filtered by Gherkin tags — `@lighthouse` scenarios only run in the Lighthouse project, `@storybook` in Storybook projects. One feature set, multiple execution contexts. |
| **Chromatic archiving via Playwright** | `@chromatic-com/playwright` captures snapshots during Playwright runs. The `takeSnapshot()` API replaces Chromatic's built-in Storybook runner, enabling BDD-driven visual testing. |
| **Open-model arrival rate (k6)** | Unlike closed-model VU iteration loops, `ramping-arrival-rate` simulates real users arriving at a constant rate regardless of response time. More realistic than fixed VU models. |
| **Custom k6 Trend metrics** | `page_duration` and `api_duration` are custom Trend metrics that separate page and API latency, enabling independent thresholds on the same k6 run. |
| **Vercel Deployment Protection bypass** | Both Playwright and k6 inject `x-vercel-protection-bypass` headers with per-CMS token resolution, enabling automated testing of protected staging deployments. |
| **Storybook feature auto-generation** | `generate:storybook-feature` script queries the running Storybook `index.json` and writes the feature file — new stories automatically get visual regression coverage. |
| **CI shard architecture** | Storybook visual tests are split into 4 parallel shards (2 desktop + 2 mobile) using Playwright's `--shard` flag, reducing CI wall-clock time. |
| **Committed env-config profiles** | Environment URLs and config are committed (not secrets) — teams can see exactly which URLs each environment targets without checking CI variables. |
| **Saved baselines** | k6 results are committed as `BASELINE.md` with run parameters, metrics, observations, and follow-ups — creating a versioned performance contract. |
