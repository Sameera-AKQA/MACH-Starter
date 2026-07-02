import { LocalizedGetter } from '@repo/core/types/base'

import { FOOTER_STUBS_DATA } from '@app/lib/config/footer-stubs-data'
import { HEADER_STUBS_DATA } from '@app/lib/config/header-stubs-data'
import { UI_MESSAGES_STUBS_DATA } from '@app/lib/config/ui-messages-stubs-data'

import { generate } from './utils'

const createLocalizedGetter =
  <T>(data: Record<string, T>): LocalizedGetter<T> =>
  () =>
    Promise.resolve(data)

// Generate files for CI without need for a full build
const stubGenerators: Record<string, () => LocalizedGetter<unknown>> = {
  'ui-messages': () => createLocalizedGetter(UI_MESSAGES_STUBS_DATA),
  footer: () => createLocalizedGetter(FOOTER_STUBS_DATA),
  header: () => createLocalizedGetter(HEADER_STUBS_DATA),
  sitemap: () => createLocalizedGetter({}),
}
for (const [name, fn] of Object.entries(stubGenerators)) {
  generate(`stub ${name}`, name, fn())
}
