import { LocalizedGetter } from './base'

export interface RedirectRule {
  source: string
  destination: string
  permanent: boolean
}

export type GetRedirects = LocalizedGetter<RedirectRule[]>

export interface GetRedirectRules {
  (locales: readonly string[]): Promise<RedirectRule[]>
}
