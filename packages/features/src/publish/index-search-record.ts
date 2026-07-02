/* eslint-disable */
import { ContentEnvironment } from './types/environments'
import { IndexRecord, SearchConfig } from './types/search'

type IndexingArgs = {
  record: IndexRecord
  environment: ContentEnvironment
  searchConfig: SearchConfig
}
export default function indexEntry({ record, environment, searchConfig }: IndexingArgs) {
  //TODO: TO BE IMPLEMENTED
  const status = 200
  return status
}
