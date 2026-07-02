import type { BrowserContext } from '@playwright/test'

const contextsWithTrustedTypesPolicy = new WeakSet<BrowserContext>()

/**
 * Register a default Trusted Types policy before navigation so @chromatic-com/playwright
 * can inject its snapshot script via addScriptTag (Storybook + Next.js preview).
 */
export async function registerChromaticTrustedTypesPolicy(context: BrowserContext): Promise<void> {
  if (contextsWithTrustedTypesPolicy.has(context)) {
    return
  }

  await context.addInitScript(() => {
    const trustedTypes = (
      window as typeof window & {
        trustedTypes?: {
          createPolicy: (
            name: string,
            rules: {
              createScript: (input: string) => string
              createScriptURL: (input: string) => string
              createHTML: (input: string) => string
            },
          ) => unknown
        }
      }
    ).trustedTypes

    if (!trustedTypes?.createPolicy) {
      return
    }

    try {
      trustedTypes.createPolicy('default', {
        createScript: (input: string) => input,
        createScriptURL: (input: string) => input,
        createHTML: (input: string) => input,
      })
    } catch {
      // Default policy already exists.
    }
  })

  contextsWithTrustedTypesPolicy.add(context)
}
