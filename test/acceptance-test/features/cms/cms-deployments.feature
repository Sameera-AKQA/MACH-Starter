Feature: CMS deployment checks
  `CMS_PROVIDER` is fixed at build time. Each CMS has its own Vercel deployment in `env-config/{ENV}.env` (e.g.
  `sit.env`, `uat.env`):
  - Contentful — `BASE_URL_CONTENTFUL` → `yarn test:e2e:cms:contentful`
  - Contentstack — `BASE_URL_CONTENTSTACK` → `yarn test:e2e:cms:contentstack`
  - Kontent.ai — `BASE_URL_KONTENT` (includes `/es` locale) → `yarn test:e2e:cms:kontent`

  Tagging: each scenario has `@cms` plus one `@cms-<provider>` tag. A run with `E2E_CMS_TARGET=contentful` (or
  `yarn test:e2e:cms:contentful`) greps `@cms-contentful` only — other CMS scenarios are skipped. They do not all run
  against one deployment. `@cms` alone runs every scenario (nightly matrix / `test:e2e:cms`).

  For local dev, use `yarn env:use:<cms>` + `yarn dev` instead.

  Protected Vercel previews need per-CMS bypass vars (`E2E_VERCEL_PROTECTION_BYPASS_CONTENTFUL`, etc.) or
  `VERCEL_AUTOMATION_BYPASS_SECRET` — see docs/TestAutomation.md.

  @cms
  @cms-contentful
  Scenario: Contentful — search results page renders
    Given I open path "/search?query=news"
    Then I should see the main landmark
    And I should see search results heading

  @cms
  @cms-contentstack
  Scenario: Contentstack — news listing loads with navigable links
    Given I open the configured news listing path
    Then I should see the main landmark
    And I should see at least one content link in main

  @cms
  @cms-kontent
  Scenario: Kontent.ai — contact page renders enquiry form
    Given I open the configured contact page path
    Then I should see the main landmark
    And I should see the contact enquiry form
