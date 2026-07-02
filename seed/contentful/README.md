# Contentful seed

## 1. In this folder

This directory holds a [Contentful space export](https://www.contentful.com/developers/docs/tutorials/cli/import-and-export/) used to seed a space with the MACH starter content model and sample content.

- `setup.json` — Seed file containing content types, editor interfaces, entries, asset metadata, and locales.
- `**images.ctfassets.net/**` — Local image files (e.g. JPEG, PNG, SVG) referenced by assets in `setup.json`. Paths mirror Contentful’s CDN layout: `images.ctfassets.net/<spaceId>/<assetId>/<hash>/<filename>`.
- `**assets.ctfassets.net/**` — Local non-image files (e.g. PDFs) referenced by assets in `setup.json`, using the same path pattern under `assets.ctfassets.net/`.

Keep these three items together. The import CLI resolves asset files from the folders next to `setup.json`.

## Prerequisites

Complete these in the [Contentful web app](https://app.contentful.com/) **before** running `contentful space import`.

### Locales

`setup.json` defines two locales:

| Code | Name | Role |
|------|------|------|
| `en` | English | Default (required) |
| `es-CO` | Spanish (Colombia) | Optional; fallback `en` |

1. **Default locale must be `en`.**  
   New spaces ship with a single default locale. Confirm under **Settings → Locales** that the default locale code is `en` (not e.g. `en-US`). The import expects the same default locale as the export; you cannot switch the default locale via the CLI—set it in the UI first.

2. **Add `es-CO` manually.**  
   Under **Settings → Locales → Add locale**:
   - **Locale code:** `es-CO`
   - **Name:** Spanish (Colombia) (or equivalent)
   - **Optional locale:** enabled
   - **Fallback locale:** `en`

   Sample entries and UI messages in `setup.json` include `es-CO` field values. If this locale is missing, import may fail or Spanish content will not map correctly.

### Target environment

- Use an **empty** environment when possible (for example a new `master` or a dedicated environment). Importing over existing content types or entries often causes conflicts.
- Note the **space ID** and **environment ID** - you will pass them to the CLI (for example `master`).

### After import (app config)

- Update the local environment variable to point the web app to the same space (`CONTENTFUL_SPACE_ID`, preview/delivery tokens, etc.).
- To enable the Spanish site route, set `NEXT_PUBLIC_LOCALES=en,es-CO` in your env file (see root `env.contentful.local` / `yarn env:use:contentful`).

## 2. How to use

1. Install the [Contentful CLI](https://www.contentful.com/developers/docs/tutorials/cli/installation/) if you do not already have it (`npm install -g contentful-cli` or use `npx contentful-cli`).
2. Log in so the CLI can use your stored credentials (no need to pass `--management-token` on each command):
  ```bash
   contentful login
  ```
   This opens a browser to authenticate with your Contentful account and saves a personal management token locally (typically in `~/.contentfulrc.json`). See [CLI authentication](https://www.contentful.com/developers/docs/tutorials/cli/authentication/).
   Run `contentful logout` when you want to remove the stored token.
3. From this directory (`seed/contentful`), import into your target space and environment:
  ```bash
   contentful space import --content-file setup.json --space-id <YOUR_SPACE_ID> --environment-id <YOUR_ENVIRONMENT_ID> 
  ```
   All options: [https://github.com/contentful/contentful-cli/blob/main/docs/space/import/README.md](https://github.com/contentful/contentful-cli/blob/main/docs/space/import/README.md)
   Replace the placeholders with your Contentful space ID and environment ID (for example `master`).

**Notes**

- Import into an empty environment when possible. Importing over existing content types or entries can fail or produce conflicts.
- To refresh this seed from Contentful, run `contentful login` if needed, then export again with assets downloaded, for example:
  ```bash
  contentful space export  --space-id <YOUR_SPACE_ID>  --environment-id <YOUR_ENVIRONMENT_ID>  --content-file setup.json  --download-assets
  ```
  All options: https://github.com/contentful/contentful-cli/blob/main/docs/space/export/README.md
