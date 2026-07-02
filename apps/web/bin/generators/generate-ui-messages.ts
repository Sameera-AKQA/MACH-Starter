import '../setup-env'

import { contentAdapter } from '@app/lib/config/content'

import { generate } from './utils'

generate('UI Messages', 'ui-messages', contentAdapter.getUIMessages)
