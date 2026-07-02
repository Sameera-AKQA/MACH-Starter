import '../setup-env'

import componentMigration from '../migrations/components'
import pageMigration from '../migrations/pages'
import snippetMigration from '../migrations/snippets'

const main = async (): Promise<void> => {
  await snippetMigration()
  await componentMigration()
  await pageMigration()
}

void main()
