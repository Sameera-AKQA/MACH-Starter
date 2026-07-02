# AKQA MACH Content Starter

AKQA’s **headless CMS blueprint**: one Turborepo codebase powers three parallel production deployments (Contentful, Contentstack, Kontent.ai). Pick the CMS at **build time** via `CMS_PROVIDER`; plug in Algolia search (per-CMS index prefixes), Airtable for enquiries, and optional CMS plugins.

---

**Guild handbook (process, onboarding, wider programme docs):** [MACH Starter — Confluence](https://akqa.atlassian.net/wiki/spaces/GUILDS/pages/396034312/MACH+Starter)


- **One repo → three Vercel projects** — same Git revision; only env differs (`CMS_PROVIDER`, Algolia prefix, CMS tokens).
- **Pluggable content layer** — migrate CMS without rewriting the whole site (`@repo/features` adapters).
- **Design system** — `@repo/ui` (atoms → organisms), Storybook.
- **Deployment failure telemetry** — `POST /api/build/failure` on each CMS Vercel project: signed **`deployment.error`** webhooks → **New Relic Logs** (`logtype: vercel-deployment-failure`) → NR alerting.

## Prerequisites

- **Node.js 24.x** — [Volta](https://volta.sh) recommended (`volta` pins are in `package.json`).
- **Yarn 1.x** (`packageManager` in root `package.json`).
- **Git**.
- **Vercel CLI** — only if you pull env vars from AKQA’s Vercel team (`vercel login`, etc.).

## Initial repository setup

Use this when you first clone the repo or onboard a new machine.

1. **Clone** this repository and open the root folder.
2. **Install Node tooling** — install Volta, then from the repo root run `yarn install` (uses workspaces).
3. **Environment variables**
   - **Recommended (AKQA Vercel):** install Vercel CLI (`yarn global add vercel` or `npm i -g vercel`), run `vercel login`, then `vercel teams switch akqa-apac`, then `yarn env:pull`. That writes gitignored `env.contentful.local`, `env.contentstack.local`, and `env.kontent.local` at the repo root (each includes its own `NEXT_PUBLIC_INDEX_PREFIX` for Algolia).
   - **Standalone / greenfield:** copy [`apps/web/.env.local.template`](apps/web/.env.local.template) to `apps/web/.env.local` and fill values manually.
4. **Select active CMS for local dev:** `yarn env:use:contentful` or `yarn env:use:contentstack` or `yarn env:use:kontent` (symlinks the matching root env file to `apps/web/.env.local`). **macOS/Linux only** — on Windows, copy the file instead of symlink.
5. **Run the site:** `yarn dev` (starts Turbo dev tasks — primarily the Next.js app in `apps/web`).
6. **Verify:** open the URL Turbo prints (typically `http://localhost:3000`).

## Using this repository as a product

Treat the starter as a **template for new sites**, not a single deployed URL:

1. **Fork or clone** into your client/project repo; wire CI (e.g. Bitbucket Pipelines) as needed.
2. **Provision three Vercel projects** (or one, if you only ship one CMS) from the same repo root with **different env**: `CMS_PROVIDER`, CMS credentials, `NEXT_PUBLIC_SITE_ORIGIN`, `NEXT_PUBLIC_INDEX_PREFIX`, etc. See [Deployment](#deployment).
3. **Never mix Algolia prefixes** across CMS variants — each stack keeps isolated indices via `NEXT_PUBLIC_INDEX_PREFIX`.
4. **Optional — deployment failure alerts:** follow [Quick start: set up from scratch](#quick-start-set-up-from-scratch) (full reference: [Vercel deployment failure → New Relic](#vercel-deployment-failure--new-relic)).
5. **Operational docs** (uptime pings on `/api/status`, New Relic, mailboxes) live in **Confluence** per your programme — link them from the client runbook.

Guild-specific governance (reviews, ownership, programme-level decisions) stays in **Confluence**; this README stays **repo-local** truth for commands and layout.

## Everyday commands

| Command | Purpose |
| ------- | ------- |
| `yarn dev` | Dev servers via Turbo (main Next app + any workspace `dev` scripts) |
| `yarn build` | Production builds (`turbo build`) |
| `yarn test` | All workspace tests |
| `yarn lint` | ESLint across packages |
| `yarn typecheck` | TypeScript `noEmit` across packages |
| `yarn format` | Prettier write |
| `yarn dev:storybook` | Storybook dev server (design system) |
| `yarn build:storybook` | Static Storybook build |
| `yarn plop` | Component generator ([Plop][plop]) |
| `yarn env:pull` / `yarn env:pull:contentful` etc. | Pull Vercel env into `env.<cms>.local` |
| `yarn env:use:<cms>` | Point `apps/web/.env.local` at a pulled env file |
| `yarn index:<cms>` / `yarn index:all` | Algolia indexer for the active CMS prefix |
| `yarn test:e2e` | Playwright BDD: functional + accessibility (`@repo/acceptance-test`) |
| `yarn test:e2e:ci` | PR-style E2E: functional + a11y, excludes `@cms` |
| `yarn playwright:install` | Install Chromium (and deps) for `@repo/acceptance-test` |

Protected **Vercel** previews need per-CMS bypass vars (**`E2E_VERCEL_PROTECTION_BYPASS_CONTENTFUL`**, **`E2E_VERCEL_PROTECTION_BYPASS_CONTENTSTACK`**, **`E2E_VERCEL_PROTECTION_BYPASS_KONTENT`**) or **`VERCEL_AUTOMATION_BYPASS_SECRET`** (same value as “Protection Bypass for Automation”) — see [docs/TestAutomation.md](docs/TestAutomation.md). With **`BASE_URL` unset**, **`PLAYWRIGHT_START_WEBSERVER=true`** can start **`next dev`** for you (default port **4173**); only one **`next dev`** per app directory — see the same doc.

Web-specific scripts (e.g. `generate`, `analyze`) live in [`apps/web/package.json`](apps/web/package.json); run via `yarn workspace web <script>`.

E2E variants (`test:e2e:core`, `test:e2e:a11y`, CMS greps, Storybook/Chromatic, Lighthouse, etc.) live in [`test/acceptance-test/package.json`](test/acceptance-test/package.json). From the repo root:

```bash
yarn workspace @repo/acceptance-test test:e2e:core
yarn workspace @repo/acceptance-test test:e2e:cms:contentful
```

See [test/acceptance-test/README.md](test/acceptance-test/README.md) and **[docs/TestAutomation.md](docs/TestAutomation.md)** for the full script list, env vars, tagging, and CI behaviour.

## Other scripts (workspace / Turbo)

- `yarn generate:dev` — Turbo `generate:dev` (needed before local web dev in some flows).
- `yarn generate:build` — Turbo `generate:build` (sitemap, redirects, etc.).
- `yarn generate` — All generators.
- `yarn lint:monorepo` — `manypkg check` for workspace package consistency.
- `yarn cm` — Commitizen (`yarn cm` for conventional commits).

### Env & indexing shortcuts (repo root)

- `yarn env:pull`: Pulls env vars from all three Vercel projects into `env.<cms>.local`. Suffix with `:contentful`, `:contentstack`, or `:kontent` for one CMS.
- `yarn env:use:<cms>`: Symlinks `env.<cms>.local` to `apps/web/.env.local` (`contentful`, `contentstack`, or `kontent`).
- `yarn index:<cms>` / `yarn index:all`: Algolia indexer per CMS prefix; `yarn index:all` runs all three.

## Repo structure

This is a Turborepo monorepo using Yarn workspaces. The basic structure is as follows:
- `apps/` - Application packages
    - `apps/web/` - Main Next.js website (using App Router)
        - `apps/web/bin/` - Node JS scripts for generators (e.g. sitemap.xml) and search indexing
        - `apps/web/public/` - Static assets
        - `apps/web/src/app/` - App Router pages and routes
            - `apps/web/src/app/[locale]/` - Locale-prefixed routes
            - `apps/web/src/app/api/` - API route handlers (includes [`/api/status`](apps/web/src/app/api/status/route.ts) for uptime probes and [`/api/build/failure`](apps/web/src/app/api/build/failure/route.ts) for deployment failure webhooks)
        - `apps/web/src/lib/config/` - Configuration code (content adapter, images, etc.)
        - `apps/web/src/lib/i18n/` - Internationalization configuration (next-intl)
        - `apps/web/src/lib/__generated__/` - Generated content JSON files
    - `apps/kontent-ai-plugins/` - CMS plugin extensions
- `packages/` - Shared packages
    - `packages/core/` - Core types, utilities, constants, and configuration
        - `packages/core/src/types/` - CMS-agnostic type definitions (use `@repo/core/types`)
        - `packages/core/src/utils/` - Utility functions (use `@repo/core/utils/general`)
        - `packages/core/src/config/` - Shared configuration (locales, slugs, etc.)
    - `packages/ui/` - Design system components (React)
        - `packages/ui/src/components/atoms/` - Basic building blocks (Button, Link, Icon, etc.)
        - `packages/ui/src/components/molecules/` - Combinations of atoms (Breadcrumbs, Banner, etc.)
        - `packages/ui/src/components/organisms/` - Complex UI sections (Header, Footer, Hero, etc.)
        - `packages/ui/src/components/templates/` - Page layouts
        - `packages/ui/src/components/utils/` - Non-visual components (`<Seo/>`, `<Dynamic/>`, etc.)
        - `packages/ui/src/contexts/` - React contexts
        - `packages/ui/src/hooks/` - Custom hooks
    - `packages/features/` - Business logic, CMS adapters, form handling
        - `packages/features/src/content/server/` - CMS adapter implementations (contentful, contentstack, kontent.ai)
    - `packages/eslint-config/` - Shared ESLint configurations
    - `packages/typescript-config/` - Shared TypeScript configurations
    - `packages/jest-presets/` - Shared Jest configurations
- `test/` - Test packages
    - `test/acceptance-test/` - Playwright + Gherkin E2E, accessibility, Chromatic Storybook visual tests, Lighthouse (see [test/acceptance-test/README.md](test/acceptance-test/README.md))
    - `test/k6-performance-test/` - k6 performance tests

**Note:** Components in `packages/ui/` should not include any references to `@repo/features/content/server` or any other server-side code.

Some more detail, with diagrams, can be found in the [Solution Design][sd-confluence] document in Confluence.

## App Router Architecture

This project uses the Next.js App Router with the following patterns:

### Server Components (Default)

Pages in `apps/web/src/app/` are React Server Components by default. They:
- Fetch data directly using the content adapter from `@repo/features`
- Pass data to client components via props
- Use `generateStaticParams` for static generation

### Client Components

Components that need interactivity (hooks, event handlers, browser APIs) must include the `'use client'` directive at the top of the file. Key client components include:
- UI components with interactivity (Header, Search, Forms, etc.)
- Components using context providers
- Components using `usePathname`, `useSearchParams`, etc.

### Internationalization

The app uses `next-intl` for internationalization:
- Routing configuration in `apps/web/src/lib/i18n/routing.ts`
- Request configuration in `apps/web/src/lib/i18n/request.ts` loads CMS UI messages from `ui-messages.json` per locale
- Server Components use `getTranslations()`; client components use `useTranslations()` via `NextIntlClientProvider`
- Locale-prefixed routes via `[locale]` segment

## Adding a Landing Page component

Follow these steps to add a landing page component, then wire it up to the CMS.

### Build your component as a standalone component using Storybook

To begin with, develop your component in Storybook.

1. Add a props interface for it to [packages/core/src/types/page-component.ts](packages/core/src/types/page-component.ts), extending from
    `BaseComponentProps`. Define the data model needed to render your component, _including only the fields you need for rendering_.
    This structure should be as CMS platform agnostic as possible and should reuse the types already
    defined in `@repo/core/types`, where appropriate. e.g. reuse `LinkData` for links.
    e.g. 

    ```typescript
    export interface MyComponentProps extends BaseComponentProps {
        title: string
        image: ImageData
        link: LinkData
        someMultiWordProp: string
    }
    ```

1. Create the component within the design system (i.e. atoms, molecules, organisms, etc.). Your
    landing page component will usually be an organism. **TIP**: Run `yarn plop` to generate a component.
1. Add a story for your component, using the [Component Story Format][storybook-csf]. Refer to an existing component,
    or follow the ["React (TS)" example][storybook-args] in the Storybook docs.

You should now be able to do all development and testing of the component using Storybook.

### Wire up the component to render on landing pages

Once your component development is complete, you can wire it up to render on landing pages.

1. Add your interface to the `PageComponent` union type in [packages/core/src/types/page-component.ts](packages/core/src/types/page-component.ts),
    using an appropriate key. e.g.

    ```typescript
    type PageComponent = /* other components */ | { 
        myComponent: MyComponentProps 
    }
    ```

1. Add the component to Contentstack:
    1. Define the appropriate structure as a Global Field in Contentstack. This does not have to be a 1-1 mapping to
        your component's model. _You should stick with the Contentstack convention of using `snake_case` identifiers/ids
        for your fields._
    1. Add your Global Field as a new block within the _Components_ Modular Block field on the _Landing Page_ content
        type.
    1. Add a new block for your component in a new or existing _Landing Page_ entry and publish it to the `development`
        environment.
1. Add support for retrieving your component from the CMS:
     1. Add any reference fields from your Global Field to the query in `getLandingPage`, in
        [packages/features/src/content/server/contentstack/get-landing-page.ts](packages/features/src/content/server/contentstack/get-landing-page.ts).
        e.g.

        ```typescript
        q.includeReference([
            /* other references */
            'components.my_component.link.internal'
        ])
        ```

    1. Optionally, add an `only` filter to the query to limit the fields returned for the above reference(s).
        e.g. 
        
        ```typescript
        q.only('components.my_component.link.internal', ['url'])
        ```

    1. Add a definition of the fields returned by the API for your component to
        [packages/features/src/content/server/contentstack/types/global-fields.ts](packages/features/src/content/server/contentstack/types/global-fields.ts).
        Reuse fields from the same file and from
        [packages/features/src/content/server/contentstack/types/built-in.ts](packages/features/src/content/server/contentstack/types/built-in.ts), 
        as appropriate.
        e.g. 

        ```typescript
        export interface MyComponentFields {
            title: string
            image: ContentstackAsset
            link: CombinedLinkField
            some_multi_word_prop: string
        }
        ```

        
    1. Add your component fields to the `ComponentFields` union type, using the key from the API response.
        e.g. 

        ```typescript
        type ComponentFields = /* other components */ | { 
            my_component: MyComponentFields 
        }
        ```

    1. Add a mapping function for your component to [packages/features/src/content/server/contentstack/mappings/components.ts](packages/features/src/content/server/contentstack/mappings/components.ts).
        This component will receive a camelized version of your component fields and should return the prop interface
        defined in the first step (i.e. from `@repo/core/types`). _Note_: there are helper functions in 
        [packages/features/src/content/server/contentstack/mappings/general.ts](packages/features/src/content/server/contentstack/mappings/general.ts) for common mappings.
        e.g. 

        ```typescript
        function mapMyComponent(fields: Camelize<MyComponentFields>): MyComponentProps { 
            /* implementation */ 
        }
        ```

    1. Wire up your mapping in the `mapComponents` function in
        [packages/features/src/content/server/contentstack/mappings/components.ts](packages/features/src/content/server/contentstack/mappings/components.ts). (Note that property names will be camelized by this
        point.)
        e.g. 

        ```typescript
        if ('myComponent' in component) { 
            return { myComponent: mapMyComponent(component.myComponent) } 
        }
        ```

1. Wire up rendering of your component in by the `Dynamic` component renderer in
    [packages/ui/src/components/utils/composites/Dynamic.tsx](packages/ui/src/components/utils/composites/Dynamic.tsx):
    1. Import your component with a dynamic import.
        e.g. 

        ```typescript
        const MyComponent = dynamic(() => import('@repo/ui/components/organisms/my-component/MyComponent.tsx'))
        ```

    1. Wire up rendering of your component in the `Dynamic` component. _Note that you should ensure your component has
        support for setting the page's `h1` header. (See example in `packages/ui/src/components/organisms/features/Features.tsx`)._  
        e.g. 
        
        ```typescript
        if ('myComponent' in component) { 
            return <MyComponent key={key} hasPageHeader={hasPageHeader} {...component.myComponent} /> 
        }
        ```


Assuming you did not skip the step to add an instance of your component on a landing page entry in Contentstack,
you should now be able to navigate to that page and see your component.

## Deployment

This repo is deployed to **three Vercel projects** in parallel — one per supported CMS provider. The repository code is identical across all three; the active CMS is selected at build time by the `CMS_PROVIDER` env var (see [apps/web/src/lib/config/content.ts](apps/web/src/lib/config/content.ts)).

```mermaid
flowchart LR
    BB[Bitbucket repo]
    PR[Pull Request]
    CI[Bitbucket Pipelines<br/>lint + typecheck + test]
    V1[Vercel<br/>akqa-mach-starter-contentful]
    V2[Vercel<br/>akqa-mach-starter-contentstack]
    V3[Vercel<br/>akqa-mach-starter-kontent]
    PR --> BB
    BB --> CI
    BB --> V1
    BB --> V2
    BB --> V3
    CI -->|status check| PR
    V1 -->|preview URL + status| PR
    V2 -->|preview URL + status| PR
    V3 -->|preview URL + status| PR
```

The end-state for every PR is **4 green status checks**:

- **3 Vercel preview deployments** (one per CMS) — these double as the build check, since each runs `yarn turbo run build --filter=web` end-to-end.
- **1 Bitbucket Pipelines `Test Pull Request` job** covering lint, format check, typecheck, and Jest. This catches things Vercel doesn't, because the Next.js build in [apps/web/package.json](apps/web/package.json) is invoked with `IGNORE_TYPESCRIPT_ERRORS=true --no-lint`.

### Vercel projects

| Vercel project                     | `CMS_PROVIDER` | Production branch |
| ---------------------------------- | -------------- | ----------------- |
| `akqa-mach-starter-contentstack`   | `contentstack` | `main`            |
| `akqa-mach-starter-contentful`     | `contentful`   | `main`            |
| `akqa-mach-starter-kontent.ai`     | `kontent.ai`   | `main`            |

All three are connected to the same Bitbucket repo via the [Vercel for Bitbucket](https://vercel.com/docs/git/vercel-for-bitbucket) app.

### Vercel deployment failure → New Relic

Forward **build/deploy failures** from each CMS Vercel project into **New Relic Logs**, then alert and notify via New Relic workflows (Slack/email) — independent of Vercel’s “creator only” deployment emails.

**Flow:** Vercel `deployment.error` (team webhook, per project) → `POST https://<project-domain>/api/build/failure` (HMAC-SHA1 signature) → [Log API](https://docs.newrelic.com/docs/logs/log-api/introduction-log-api/) → NRQL alert → workflow.

Implementation: [`apps/web/src/app/api/build/failure/route.ts`](apps/web/src/app/api/build/failure/route.ts), [`apps/web/src/lib/build-failure/`](apps/web/src/lib/build-failure/).

#### Quick start: set up from scratch

Use this checklist **once per CMS Vercel project** (Contentful, Contentstack, Kontent). The same New Relic account and license key can be shared across all three; each project still needs its **own webhook URL and signing secret**.

**Before you start:** the app must already be deployed to Vercel (this repo’s `apps/web` on that project). You need access to the **Vercel team** and the **New Relic account** used for the programme.

---

**A. New Relic (one-time per account)**

1. Open [New Relic](https://one.newrelic.com) → pick the correct **account** (US vs EU matters for the log API URL).
2. **API keys** → create or copy an **Ingest – License** key → this becomes `NEW_RELIC_LICENSE_KEY` (same value on all three Vercel projects unless you deliberately split accounts).
3. Note the Log API host: US `https://log-api.newrelic.com/log/v1`, EU `https://log-api.eu.newrelic.com/log/v1` → `NEW_RELIC_LOG_API_URL` if not US.

---

**B. Vercel environment variables (repeat per project)**

1. Vercel → open **one** project (e.g. `akqa-mach-starter-contentful`) → **Settings** → **Environment Variables**.
2. Add for **Production** and **Preview** (or Production only):

   | Name | Value |
   | ---- | ----- |
   | `NEW_RELIC_LICENSE_KEY` | Ingest license key from step A |
   | `BUILD_FAILURE_WEBHOOK_ENABLED` | `true` (literal; anything else disables ingest) |
   | `BUILD_FAILURE_DEPLOYMENT_ENVS` | `production` or `production,preview` |
   | `NEW_RELIC_LOG_API_URL` | Only if EU (see step A) |
   | `VERCEL_WEBHOOK_SECRET` | Leave empty for now — fill after step C |

3. **Redeploy** Production (and Preview if you use it) so the new env vars are on the running deployment.

---

**C. Vercel webhook (repeat per project)**

1. Copy the project’s **production URL** (e.g. `https://akqa-mach-starter-contentful.vercel.app`).
2. If **Deployment Protection** is on: Vercel → project → **Settings** → **Deployment Protection** → **Protection Bypass for Automation** → copy the bypass secret.
3. Vercel → **Team Settings** → **Webhooks** → **Create Webhook** (or project-scoped webhook):
   - **Projects:** select **only this** CMS project.
   - **URL:** `https://<production-domain>/api/build/failure`  
     If protection is enabled, append: `?x-vercel-protection-bypass=<bypass-secret>` (Vercel edge uses this; the app does not read the header).
   - **Events:** tick **`deployment.error`** only.
   - **Signing secret:** Vercel shows a secret when the webhook is created — copy it.
4. Back in **Environment Variables**, set `VERCEL_WEBHOOK_SECRET` to that signing secret (same environments as step B) and **redeploy** again.

---

**D. Prove the pipeline works**

1. Trigger a **failed deployment** on that project (e.g. temporary build break on a branch), or send a signed test `POST` with Postman (body + `x-vercel-signature` HMAC-SHA1).
2. In Vercel → **Webhook** → **Recent deliveries**, confirm **2xx** (not 401/403).
3. In New Relic → **Logs** → run:

   ```nrql
   SELECT * FROM Log WHERE logtype = 'vercel-deployment-failure' SINCE 1 hour ago LIMIT 20
   ```

   You should see `projectName`, `deploymentTarget`, `vercelEventId`, etc.

4. Repeat **B–D** for the other two CMS projects (new webhook URL + secret per project; reuse `NEW_RELIC_LICENSE_KEY`).

---

**E. Alerts and email/Slack (one-time in New Relic)**

1. **Alerts** → **Alert policies** → create a policy (e.g. “Vercel deployment failures”).
2. **Add condition** → **NRQL** → data type **Logs**:
   - Query: `SELECT count(*) FROM Log WHERE logtype = 'vercel-deployment-failure'`
   - Threshold: **above 0** for at least **1 minute**
   - **Evaluation method:** **Event timer** (not Event flow)
   - **Facet:** `concat(projectName, ' — ', deploymentTarget)` (readable `{{issueTitle}}` in notifications)
3. Policy → **Issue preferences** → **Create an issue per condition and signal**.
4. **Workflows** → attach to that policy → add **Email** and/or **Slack** → for email, put copy in **Customize message → Custom details** and insert variables via the **`{{`** menu (e.g. `{{issueTitle}}`, `{{issuePageUrl}}`).

When all three projects are done, one failed deploy on any CMS should produce a log row, open an issue, and notify the channel.

---

#### Reference: environment variables

Set on **Production** and **Preview** (or only Production if you do not want preview noise):

| Variable | Notes |
| -------- | ----- |
| `VERCEL_WEBHOOK_SECRET` | Must match the **Signing secret** of **that** project’s webhook (three projects → three secrets). |
| `NEW_RELIC_LICENSE_KEY` | **Ingest – License** key from New Relic; one key can be shared across all three projects. |
| `BUILD_FAILURE_WEBHOOK_ENABLED` | Literal `true` to ingest; any other value returns `{ ok: true, ignored: true }`. |
| `BUILD_FAILURE_DEPLOYMENT_ENVS` | Comma-separated `payload.target` values (e.g. `production` or `production,preview`). Defaults to `production,preview` when unset. |
| `NEW_RELIC_LOG_API_URL` | Defaults to US Log API; set EU URL if your account is EU. |

#### 2. Vercel team webhooks (one per CMS project)

In **Vercel → Team → Settings → Webhooks** (or project settings, scoped to **one** project):

1. **URL:** `https://<that-project-production-domain>/api/build/failure?x-vercel-protection-bypass=<by-pass-secret-from-Vercel>` (each CMS project points at hostname and has its own hook). It's very important to pass by-pass parameter to pass Vercel deployment authentication.
2. **Events:** `deployment.error` only.
3. **Signing secret:** once webhook is created, copy the generated secret and save into that project’s `VERCEL_WEBHOOK_SECRET`.
4. Save and trigger a failing deploy (or use Postman below) to verify.

**Deployment Protection:** If external tools (e.g. New Relic Synthetics on `/api/status`) get **401**, add [Protection Bypass for Automation](https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation) on the **caller** URL. This route does **not** validate `x-vercel-protection-bypass`; Vercel webhooks are delivered by Vercel to your deployment URL.

#### 3. Route behaviour

| HTTP | Meaning |
| ---- | ------- |
| **200** `{ ok: true }` | Signed `deployment.error` ingested to New Relic. |
| **200** `{ ok: true, ignored: true }` | Valid signature but forwarding disabled, wrong event type, or `payload.target` not in `BUILD_FAILURE_DEPLOYMENT_ENVS`. |
| **403** `invalid_signature` | Missing/wrong `x-vercel-signature` or `VERCEL_WEBHOOK_SECRET` mismatch. Signature is **HMAC-SHA1** hex of the **raw** JSON body ([Vercel webhooks](https://vercel.com/docs/observability/webhooks-overview/webhooks-api)). |
| **500** | Missing `VERCEL_WEBHOOK_SECRET` or `NEW_RELIC_LICENSE_KEY` on the deployment. |
| **502** `new_relic_ingest_failed` | Log API rejected the payload (check deployment logs). |

#### 4. Verify logs in New Relic

In **Logs** or **Query your data**, use the same account as `NEW_RELIC_LICENSE_KEY`:

```nrql
SELECT count(*) FROM Log WHERE logtype = 'vercel-deployment-failure'
FACET concat(projectName, ' — ', deploymentTarget)
```

Faceting builds a readable **issue title** in Slack/email (`{{issueTitle}}`); without a facet, notifications often lack project/context.

#### 5. Alerting (New Relic)

Create a **policy** and **NRQL alert condition** on **Logs**:

- **Query (example):** `SELECT count(*) FROM Log WHERE logtype = 'vercel-deployment-failure'`
- **Threshold:** at least **1** event in **1 minute** (tune for your noise level).
- **Aggregation window:** **1 minute**.
- **Evaluation method:** **Event timer** (not Event flow) — sparse failure logs need a timer so issues open and close predictably.
- **Facet:**  `FACET concat(projectName, ' — ', deploymentTarget)` and use `{{issueTitle}}` in the workflow.
- **Policy → Issue preferences:** **Create an issue per condition and signal** (not one issue per policy).

#### 6. Notifications (workflow)

Attach a **workflow** to the policy (Slack and/or **Email**).

Dynamic values aren't needed for the email template, facet generated string will be added in there instead.

#### Troubleshooting

| Symptom | Likely cause |
| ------- | ------------- |
| **403** `invalid_signature` | Wrong secret for that Vercel project; body edited after signing; signature not full 40-char hex.
| Log API **202** but empty NRQL | `timestamp` too old in manual tests (use current time); wrong account; `SINCE` window too narrow. |
| One CMS never logs | Webhook URL or `VERCEL_WEBHOOK_SECRET` points at another project. |
| Alert fires late or once | Event flow + long window; facet only `projectName`; policy set to one issue per policy. |
| Email shows raw `{{...}}` | Variables in wrong UI field or invalid variable names — use Custom details and menu-backed names. |
| Alerts configurations are very important to be set with the already listed configurations, otherwise, an alert can be sent just once and with the long delay. Also, next alert isn't sent while the previous one is still opened, that's why the close-gap is minimum and short to 5 minutes.

### Observability overview

| Concern | Mechanism |
| ------- | --------- |
| **Site reachable / `/api/status`** | New Relic **Ping** (or similar) against `https://<production-domain>/api/status` — expect HTTP **200**. |
| **Build/deploy failed** | Vercel team webhook → `POST /api/build/failure` → New Relic Logs → NRQL alert → workflows. See [Vercel deployment failure → New Relic](#vercel-deployment-failure--new-relic). |
| **Vercel Deployment Protection** | External pings may get **401** until bypass is on the monitor URL ([Protection Bypass for Automation](https://vercel.com/docs/deployment-protection/methods-to-bypass-deployment-protection/protection-bypass-automation)). |

### Pulling environment variables locally

Once a Vercel project is set up, the **Vercel CLI** can download its env vars into a local file so you can run the app against any of the three CMSs without copying values by hand from the dashboard.

#### One-time setup

```bash
yarn global add vercel  # or: npm i -g vercel
vercel login            # opens a browser to authenticate
vercel teams switch akqa-apac
```

#### Pull env vars per CMS

Three yarn aliases wrap the `vercel link` + `vercel env pull` dance so you don't have to remember the project names or `cd` into `apps/web/`:

```bash
yarn env:pull              # pull all three sequentially
yarn env:pull:contentful   # pull only Contentful  -> env.contentful.local
yarn env:pull:contentstack # pull only Contentstack -> env.contentstack.local
yarn env:pull:kontent      # pull only Kontent.ai   -> env.kontent.local
```

Each alias does:

1. `vercel link --yes --scope akqa-apac --project <name>` — writes `apps/web/.vercel/project.json`. This file is overwritten on every re-link, so it's safe to alternate freely between the three.
2. `vercel env pull --yes --environment=development ../../env.<cms>.local` — writes the env file at the repo root.

After running, you'll have three gitignored files at the repo root, each containing every env var Vercel has set for that project's **Development** scope.

> The `--environment` flag accepts `development | preview | production`. The aliases pull `development` for local `yarn dev`. To debug against the values that actually run on Vercel, run the underlying CLI commands with `--environment=preview` or `--environment=production` and a different output filename.

#### Activate one of them for `yarn dev`

Next.js auto-loads `apps/web/.env.local`, so point that at whichever CMS you want to develop against. Three more yarn aliases create a symlink so re-pulling automatically updates the active file:

```bash
yarn env:use:contentful    # symlink env.contentful.local   -> apps/web/.env.local
yarn env:use:contentstack  # symlink env.contentstack.local -> apps/web/.env.local
yarn env:use:kontent       # symlink env.kontent.local      -> apps/web/.env.local
```

Then run `yarn dev` as usual. (The aliases use `ln -sf`, so they're macOS/Linux only — Windows users should `cp` the file manually.)

#### Refreshing values after someone changes Vercel

If a teammate adds or rotates a variable in Vercel, just re-run `yarn env:pull` (or the per-CMS variant). No need to relink — the alias relinks too.

#### Pushing changes the other way

For the rare case you've changed a value locally and want it reflected in Vercel:

```bash
vercel env add CMS_ACCESS_TOKEN preview     # interactive prompt for the value
vercel env rm  CMS_ACCESS_TOKEN preview     # remove
vercel env ls                               # list all
```

Generally prefer the Vercel dashboard for this — env-var changes deserve a UI audit log.

### Per-CMS Algolia indexing

**Algolia maintains a separate set of indexes for each CMS.** Contentful writes to `contentful_<locale>`, Contentstack writes to `contentstack_<locale>`, Kontent.ai writes to `kontent_ai_<locale>`. As a result:

- A search on the Contentful preview will never return Contentstack or Kontent.ai hits.
- Re-indexing one CMS never overwrites another's data.
- Each CMS can be re-indexed independently without coordinating with the others.

The isolation comes from the `NEXT_PUBLIC_INDEX_PREFIX` environment variable, which is set to a different value in each Vercel project. Everything else — the indexer script, the search UI, the unpublish webhook — is identical across the three projects and just reads the prefix at runtime.

#### Naming convention

The index name is computed by `getIndexName(locale)` in [packages/core/src/utils/search.ts](packages/core/src/utils/search.ts):

```ts
return `${INDEX_PREFIX}_${locale}`
```

```31:31:env.contentful.local
NEXT_PUBLIC_INDEX_PREFIX=contentful
```

```25:25:env.contentstack.local
NEXT_PUBLIC_INDEX_PREFIX=contentstack
```

```19:19:env.kontent.local
NEXT_PUBLIC_INDEX_PREFIX=kontentai
```

If you re-pull from Vercel with `vercel env pull`, make sure the prefix in the dashboard matches this convention so the pulled file ends up correct.

#### Populate the per-CMS indices

The first time you set up a new prefix (or after a major content change), run the indexer **once per CMS** to populate the new Algolia indices. The indexer reads from whichever CMS `CMS_PROVIDER` points to, and writes into whichever indices `NEXT_PUBLIC_INDEX_PREFIX` names. Three yarn aliases wrap the env-switch + indexer in one command:

```bash
yarn index:all          # run all three in sequence
yarn index:contentful   # symlink env.contentful.local + index Contentful content
yarn index:contentstack # symlink env.contentstack.local + index Contentstack content
yarn index:kontent_ai      # symlink env.kontent.local + index Kontent.ai content
```

### Live Preview
Live preview is implemented for each CMS. Additional manual steps are needed in your chosen CMS to complete the set up. Full set up guide [here](https://akqa.atlassian.net/wiki/spaces/GUILDS/pages/1875673125/Live+Preview+Setup+WIP).

Inspector style editing is also implemented for existing page templates. Each CMS refers to this as something different:
* [Contentful - Inspector Mode](https://www.contentful.com/developers/docs/tutorials/preview/inspector-mode/)
* [Kontent.ai - Edit links with Smart Link SDK](https://kontent.ai/learn/docs/preview/activate-live-preview#a-implement-inline-editing-with-smart-link-sdk)
* [Contentstack - Live Edit Tags](https://www.contentstack.com/docs/developers/set-up-live-preview/set-up-live-edit-tags-for-entries-with-rest)

To add the inspector / inline editing to a new component:
1. Make sure the corresponding content server mapping and `get-*.ts` file contain the `previewDetails` props with either `entryId` or `editTags` (`entryId` for Contentful and Kontent.ai, and `editTags` for Contentstack). See other component mappings and `get-*.ts` files for examples.
2. In your React component, apply the correct edit tags using the `getPreviewEditTags` helper function, making sure to pass in the `previewDetails` from the server mapping and the correct `fieldId`, e.g.
```
const MyEditableComponent = (textContent: string, previewDetails: PreviewDetails) => {
    return (
        <Text {...getPreviewEditTags(previewDetails, 'textContent')}>
            {textContent}
        </Text>
    )
}
```
There are multiple examples in the codebase for reference.


### Code clean up
There will be some code clean up needed depending on your chosen CMS.

* In `packages/ui/src/utils`, you only need to keep one of the following files: `contentful-editor.ts`, `contentstack-editor.ts`, `kontentai-editor.ts`. The other two can be removed (along with the corresponding test files). In `live-preview.ts`, remove the two unnecessary CMS cases from the switch statement.
* If you are using **Contentstack**:
    * Remove all api routes in `apps/web/src/app/api/preview` and `apps/web/src/app/api/revalidate`. These are only needed for Contentful and Kontent.ai live preview.
* If you are using **Contentful** or **Kontent.ai**:
    * In any `page.tsx` file that uses live preview, you may remove the logic surrounding preview hashes. This is only needed for Contentstack live preview. Remove the `searchParams` and delete the `previewHash` variable. Contentful and Kontent.ai use `draftMode` to determine the preview state.
    * In `apps/web/src/proxy.ts`, you may delete `livePreviewHash` and remove the `if (livePreviewHash)` condition.  
    