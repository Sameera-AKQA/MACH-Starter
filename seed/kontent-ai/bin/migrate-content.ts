import '../setup-env'

import assetMigration from '../migrations/assets'
import contentComponentsMigration from '../migrations/content-components'
import contentDataMigration from '../migrations/content-data'
import contentPagesMigration from '../migrations/content-pages'
import publishMigration from '../migrations/publish'

const main = async (): Promise<void> => {
  await assetMigration()
  await contentComponentsMigration()
  await contentPagesMigration()
  await contentDataMigration()
  await publishMigration()
}

void main()
