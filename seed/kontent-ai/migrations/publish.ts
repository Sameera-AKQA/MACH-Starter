/* eslint-disable camelcase */
import { LanguageCodenames, SampleContentItemCodenames } from '../constants/constants'
import { apiClient } from './api-client'

const migration = async (): Promise<void> => {
  console.log('Publishing content items...')

  for (const contentItem of Object.values(SampleContentItemCodenames)) {
    try {
      console.log(`Publishing content item: ${contentItem}`)
      await apiClient
        .publishLanguageVariant()
        .byItemCodename(contentItem)
        .byLanguageCodename(LanguageCodenames.english)
        .withData({
          display_timezone: 'Australia/Sydney',
        })
        .toPromise()
      console.log(`Published: ${contentItem}`)
    } catch (error) {
      console.error(`Error publishing content item: ${contentItem}`, JSON.stringify(error))
    }
  }
}

export default migration
