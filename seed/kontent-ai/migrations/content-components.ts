import { ComponentExternalIds, SampleContentItemCodenames } from '../constants/constants'
import { apiClient } from './api-client'
import { createContentItem } from './utils'

const contentItemsConfig = [
  {
    name: 'Sample Accordion Item',
    codename: SampleContentItemCodenames.accordionItem,
    externalId: ComponentExternalIds.accordionItem,
  },
  {
    name: 'Sample Accordion',
    codename: SampleContentItemCodenames.accordion,
    externalId: ComponentExternalIds.accordion,
  },
  {
    name: 'Sample Single Image',
    codename: SampleContentItemCodenames.singleImage,
    externalId: ComponentExternalIds.singleImage,
  },
  {
    name: 'Google Link',
    codename: SampleContentItemCodenames.googleExternalLink,
    externalId: ComponentExternalIds.combinedLinkField,
  },
  {
    name: 'Link to Sample Internal Page',
    codename: SampleContentItemCodenames.internalPageLink,
    externalId: ComponentExternalIds.combinedLinkField,
  },
  {
    name: 'Link to Home Page',
    codename: SampleContentItemCodenames.homePageLink,
    externalId: ComponentExternalIds.combinedLinkField,
  },
  {
    name: 'Link to Contact Us Page',
    codename: SampleContentItemCodenames.contactUsPageLink,
    externalId: ComponentExternalIds.combinedLinkField,
  },
  { name: 'Sample Category', codename: SampleContentItemCodenames.category, externalId: ComponentExternalIds.category },
  {
    name: 'Facebook Link',
    codename: SampleContentItemCodenames.facebookSocialLink,
    externalId: ComponentExternalIds.socialLink,
  },
  {
    name: 'Instagram Link',
    codename: SampleContentItemCodenames.instagramSocialLink,
    externalId: ComponentExternalIds.socialLink,
  },
  {
    name: 'LinkedIn Link',
    codename: SampleContentItemCodenames.linkedinSocialLink,
    externalId: ComponentExternalIds.socialLink,
  },
  {
    name: 'Contact Details',
    codename: SampleContentItemCodenames.contactDetails,
    externalId: ComponentExternalIds.contactDetails,
  },
  {
    name: 'Message',
    codename: SampleContentItemCodenames.messageFormField,
    externalId: ComponentExternalIds.formField,
  },
  { name: 'Email', codename: SampleContentItemCodenames.emailFormField, externalId: ComponentExternalIds.formField },
  { name: 'Name', codename: SampleContentItemCodenames.nameFormField, externalId: ComponentExternalIds.formField },
  {
    name: 'Enquiry Form',
    codename: SampleContentItemCodenames.enquiryForm,
    externalId: ComponentExternalIds.enquiryForm,
  },
  {
    name: 'First Sample Feature Item',
    codename: SampleContentItemCodenames.firstFeatureItem,
    externalId: ComponentExternalIds.featureItem,
  },
  {
    name: 'Second Sample Feature Item',
    codename: SampleContentItemCodenames.secondFeatureItem,
    externalId: ComponentExternalIds.featureItem,
  },
  { name: 'Sample Features', codename: SampleContentItemCodenames.features, externalId: ComponentExternalIds.features },
  { name: 'Footer', codename: SampleContentItemCodenames.footer, externalId: ComponentExternalIds.footer },
  {
    name: 'Sample Menu Group',
    codename: SampleContentItemCodenames.menuGroup,
    externalId: ComponentExternalIds.menuGroup,
  },
  {
    name: 'Not Found Page Menu',
    codename: SampleContentItemCodenames.pageNotFoundMenu,
    externalId: ComponentExternalIds.menuGroup,
  },
  { name: 'Header', codename: SampleContentItemCodenames.header, externalId: ComponentExternalIds.header },
  {
    name: 'Sample News Listing',
    codename: SampleContentItemCodenames.newsListing,
    externalId: ComponentExternalIds.newsListing,
  },
  {
    name: 'Sample Related Content',
    codename: SampleContentItemCodenames.relatedContent,
    externalId: ComponentExternalIds.relatedContent,
  },
  { name: 'UI Messages', codename: SampleContentItemCodenames.uiMessages, externalId: ComponentExternalIds.uiMessages },
  {
    name: 'Home Redirect Entry',
    codename: SampleContentItemCodenames.redirectEntry,
    externalId: ComponentExternalIds.redirectEntry,
  },
  {
    name: 'Redirects Config',
    codename: SampleContentItemCodenames.redirectsConfig,
    externalId: ComponentExternalIds.redirectConfig,
  },
]

const migration = async (): Promise<void> => {
  console.log('Creating component content items...')

  const content = contentItemsConfig.map((config) => createContentItem(config.name, config.codename, config.externalId))

  for (const contentItem of content) {
    try {
      console.log(`Creating component content item: ${contentItem.name}...`)
      await apiClient.addContentItem().withData(contentItem).toPromise()
      console.log(`Created: ${contentItem.name}`)
    } catch (error) {
      console.error(`Error creating componentcontent item ${contentItem.name}:`, JSON.stringify(error))
    }
  }
}

export default migration
