import { SampleContentItemCodenames, PageExternalIds } from '../constants/constants'
import { apiClient } from './api-client'
import { createContentItem } from './utils'

const contentItemsConfig = [
  {
    name: 'Sample Article Page',
    codename: SampleContentItemCodenames.articlePage,
    externalId: PageExternalIds.article,
  },
  {
    name: 'Sample Landing Page',
    codename: SampleContentItemCodenames.landingPage,
    externalId: PageExternalIds.landingPage,
  },
  { name: 'Home Page', codename: SampleContentItemCodenames.homePage, externalId: PageExternalIds.landingPage },
  {
    name: 'Contact Us Page',
    codename: SampleContentItemCodenames.contactUsPage,
    externalId: PageExternalIds.contactUsPage,
  },
  {
    name: 'Privacy Policy Page',
    codename: SampleContentItemCodenames.privacyPolicyPage,
    externalId: PageExternalIds.landingPage,
  },
  {
    name: 'News Landing Page',
    codename: SampleContentItemCodenames.newsLandingPage,
    externalId: PageExternalIds.newsLandingPage,
  },
  {
    name: 'Not Found Page',
    codename: SampleContentItemCodenames.notFoundPage,
    externalId: PageExternalIds.notFoundPage,
  },
]

const migration = async (): Promise<void> => {
  console.log('Creating page content items...')

  const content = contentItemsConfig.map((config) => createContentItem(config.name, config.codename, config.externalId))

  for (const contentItem of content) {
    try {
      console.log(`Creating page content item: ${contentItem.name}...`)
      await apiClient.addContentItem().withData(contentItem).toPromise()
      console.log(`Created: ${contentItem.name}`)
    } catch (error) {
      console.error(`Error creating page content item ${contentItem.name}:`, JSON.stringify(error))
    }
  }
}

export default migration
