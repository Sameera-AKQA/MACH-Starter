/* eslint-disable camelcase */
import { LanguageVariantContracts, LanguageVariantElementsBuilder } from '@kontent-ai/management-sdk'

import { AssetExternalIds, LanguageCodenames, SampleContentItemCodenames } from '../constants/constants'
import { apiClient } from './api-client'

const now = new Date().toISOString()

const createSEOData = (
  builder: LanguageVariantElementsBuilder,
  title: string,
  description: string,
  keywords: string,
) => {
  return [
    builder.textElement({
      element: {
        codename: 'seo__title',
      },
      value: title,
    }),
    builder.textElement({
      element: {
        codename: 'seo__description',
      },
      value: description,
    }),
    builder.textElement({
      element: {
        codename: 'seo__keywords',
      },
      value: keywords,
    }),
    builder.multipleChoiceElement({
      element: {
        codename: 'seo__no_index',
      },
      value: [
        {
          codename: 'no',
        },
      ],
    }),
  ]
}

const buildContentData = (
  builder: LanguageVariantElementsBuilder,
  codename: SampleContentItemCodenames,
): LanguageVariantContracts.IUpsertLanguageVariantPostContract => {
  switch (codename) {
    case SampleContentItemCodenames.accordionItem:
      return {
        elements: [
          builder.textElement({
            element: {
              codename: 'heading',
            },
            value: 'What is Lorem Ipsum?',
          }),
          builder.richTextElement({
            element: {
              codename: 'content',
            },
            value:
              '<p><strong>Lorem Ipsum</strong>, sometimes referred to as ‘lipsum’, is the placeholder text used in design when creating content. It helps designers plan out where the content will sit, without needing to wait for the content to be written and approved.</p>\n<p>It originally comes from a <em>Latin</em> text, but to today’s reader, it’s seen as gibberish. This is the clever bit, as it helps show what on-page text will look like – without distracting from the main focus, the overall design.</p>',
          }),
        ],
      }
    case SampleContentItemCodenames.accordion:
      return {
        elements: [
          builder.textElement({
            element: {
              codename: 'title',
            },
            value: 'Sample accordion',
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'items',
            },
            value: [
              {
                codename: SampleContentItemCodenames.accordionItem,
              },
            ],
          }),
        ],
      }
    case SampleContentItemCodenames.singleImage:
      return {
        elements: [
          builder.assetElement({
            element: {
              codename: 'image',
            },
            value: [{ external_id: AssetExternalIds.sampleImage }],
          }),
          builder.multipleChoiceElement({
            element: {
              codename: 'with_caption',
            },
            value: [
              {
                codename: 'yes',
              },
            ],
          }),
          builder.textElement({
            element: {
              codename: 'caption',
            },
            value: 'This is a caption for a single image.',
          }),
          builder.multipleChoiceElement({
            element: {
              codename: 'aspect_ratio',
            },
            value: [
              {
                codename: 'original',
              },
            ],
          }),
        ],
      }
    case SampleContentItemCodenames.landingPage:
      return {
        elements: [
          builder.customElement({
            element: {
              codename: 'title',
            },
            value: 'Sample Landing Page',
          }),
          builder.urlSlugElement({
            element: {
              codename: 'slug',
            },
            mode: 'custom',
            value: '/sample-landing-page',
          }),
          builder.customElement({
            element: {
              codename: 'is_url_valid',
            },
            value: '/sample-landing-page',
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'components',
            },
            value: [
              {
                codename: SampleContentItemCodenames.accordion,
              },
              {
                codename: SampleContentItemCodenames.singleImage,
              },
            ],
          }),
          ...createSEOData(builder, 'Sample Landing Page', 'A sample landing page for the website.', 'landing page'),
        ],
      }
    case SampleContentItemCodenames.googleExternalLink:
      return {
        elements: [
          builder.textElement({
            element: {
              codename: 'title',
            },
            value: 'Google',
          }),
          builder.textElement({
            element: {
              codename: 'external_link',
            },
            value: 'https://www.google.com',
          }),
        ],
      }
    case SampleContentItemCodenames.internalPageLink:
      return {
        elements: [
          builder.textElement({
            element: {
              codename: 'title',
            },
            value: 'Link to Sample Page',
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'reference_link',
            },
            value: [
              {
                codename: SampleContentItemCodenames.landingPage,
              },
            ],
          }),
        ],
      }
    case SampleContentItemCodenames.category:
      return {
        elements: [
          builder.customElement({
            element: {
              codename: 'title',
            },
            value: 'Placeholder Category',
          }),
          builder.textElement({
            element: {
              codename: 'key',
            },
            value: 'example',
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'link',
            },
            value: [
              {
                codename: SampleContentItemCodenames.googleExternalLink,
              },
            ],
          }),
        ],
      }
    case SampleContentItemCodenames.articlePage:
      return {
        elements: [
          builder.textElement({
            element: {
              codename: 'title',
            },
            value: 'A Sample Article',
          }),
          builder.urlSlugElement({
            element: {
              codename: 'slug',
            },
            mode: 'custom',
            value: '/news/2026/01/sample-article',
          }),
          builder.customElement({
            element: {
              codename: 'is_url_valid',
            },
            value: '/news/2026/01/sample-article',
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'category',
            },
            value: [
              {
                codename: SampleContentItemCodenames.category,
              },
            ],
          }),
          builder.dateTimeElement({
            element: {
              codename: 'published_date',
            },
            value: now,
            display_timezone: 'Australia/Sydney',
          }),
          builder.textElement({
            element: {
              codename: 'author',
            },
            value: 'Mr Fake Name',
          }),
          builder.textElement({
            element: {
              codename: 'intro',
            },
            value:
              'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam a elit orci. Sed scelerisque dapibus odio, nec suscipit turpis tincidunt non. Aenean sit amet volutpat orci. Nullam hendrerit congue lacus, consequat luctus justo sollicitudin quis.',
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'components',
            },
            value: [
              {
                codename: SampleContentItemCodenames.singleImage,
              },
            ],
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'related_content',
            },
            value: [
              {
                codename: SampleContentItemCodenames.relatedContent,
              },
            ],
          }),
          ...createSEOData(builder, 'A Sample Article', 'A sample article for the website.', 'article'),
        ],
      }
    case SampleContentItemCodenames.facebookSocialLink:
      return {
        elements: [
          builder.textElement({
            element: {
              codename: 'title',
            },
            value: 'Facebook',
          }),
          builder.multipleChoiceElement({
            element: {
              codename: 'type',
            },
            value: [
              {
                codename: 'facebook',
              },
            ],
          }),
          builder.textElement({
            element: {
              codename: 'link',
            },
            value: 'https://www.facebook.com/akqa',
          }),
        ],
      }
    case SampleContentItemCodenames.instagramSocialLink:
      return {
        elements: [
          builder.textElement({
            element: {
              codename: 'title',
            },
            value: 'Instagram',
          }),
          builder.multipleChoiceElement({
            element: {
              codename: 'type',
            },
            value: [
              {
                codename: 'instagram',
              },
            ],
          }),
          builder.textElement({
            element: {
              codename: 'link',
            },
            value: 'https://www.instagram.com/akqa',
          }),
        ],
      }
    case SampleContentItemCodenames.linkedinSocialLink:
      return {
        elements: [
          builder.textElement({
            element: {
              codename: 'title',
            },
            value: 'LinkedIn',
          }),
          builder.multipleChoiceElement({
            element: {
              codename: 'type',
            },
            value: [
              {
                codename: 'linkedin',
              },
            ],
          }),
          builder.textElement({
            element: {
              codename: 'link',
            },
            value: 'https://au.linkedin.com',
          }),
        ],
      }
    case SampleContentItemCodenames.messageFormField:
      return {
        elements: [
          builder.textElement({
            element: {
              codename: 'label',
            },
            value: 'Message',
          }),
          builder.textElement({
            element: {
              codename: 'placeholder',
            },
            value: 'Please type your message here...',
          }),
        ],
      }
    case SampleContentItemCodenames.emailFormField:
      return {
        elements: [
          builder.textElement({
            element: {
              codename: 'label',
            },
            value: 'Email',
          }),
          builder.textElement({
            element: {
              codename: 'placeholder',
            },
            value: 'example@email.com',
          }),
        ],
      }
    case SampleContentItemCodenames.nameFormField:
      return {
        elements: [
          builder.textElement({
            element: {
              codename: 'label',
            },
            value: 'Email',
          }),
          builder.textElement({
            element: {
              codename: 'placeholder',
            },
            value: 'example@email.com',
          }),
        ],
      }
    case SampleContentItemCodenames.contactDetails:
      return {
        elements: [
          builder.textElement({
            element: {
              codename: 'title',
            },
            value: 'Contact Details',
          }),
          builder.textElement({
            element: {
              codename: 'social_heading',
            },
            value: 'Contacts',
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'social_links',
            },
            value: [
              {
                codename: SampleContentItemCodenames.facebookSocialLink,
              },
              {
                codename: SampleContentItemCodenames.instagramSocialLink,
              },
              {
                codename: SampleContentItemCodenames.linkedinSocialLink,
              },
            ],
          }),
          builder.textElement({
            element: {
              codename: 'address_heading',
            },
            value: 'Sydney',
          }),
          builder.textElement({
            element: {
              codename: 'address',
            },
            value: '1 Example Street, Sydney NSW 2000',
          }),
          builder.textElement({
            element: {
              codename: 'email',
            },
            value: 'info@example.com',
          }),
        ],
      }
    case SampleContentItemCodenames.enquiryForm:
      return {
        elements: [
          builder.textElement({
            element: {
              codename: 'title',
            },
            value: 'Enquiry Form',
          }),
          builder.textElement({
            element: {
              codename: 'description',
            },
            value: 'This is a description for a sample enquiry form.',
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'name_field',
            },
            value: [
              {
                codename: SampleContentItemCodenames.nameFormField,
              },
            ],
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'email_field',
            },
            value: [
              {
                codename: SampleContentItemCodenames.emailFormField,
              },
            ],
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'message_field',
            },
            value: [
              {
                codename: SampleContentItemCodenames.messageFormField,
              },
            ],
          }),
          builder.textElement({
            element: {
              codename: 'primary_button_text',
            },
            value: 'Submit',
          }),
          builder.textElement({
            element: {
              codename: 'success_message',
            },
            value: 'Your message has been sent!',
          }),
          builder.textElement({
            element: {
              codename: 'error_message',
            },
            value: 'There was an error sending your message. Please try again.',
          }),
        ],
      }
    case SampleContentItemCodenames.contactUsPage:
      return {
        elements: [
          builder.textElement({
            element: {
              codename: 'title',
            },
            value: 'Contact Us',
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'components',
            },
            value: [
              {
                codename: SampleContentItemCodenames.accordion,
              },
            ],
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'contact_details',
            },
            value: [
              {
                codename: SampleContentItemCodenames.contactDetails,
              },
            ],
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'enquiry_form',
            },
            value: [
              {
                codename: SampleContentItemCodenames.enquiryForm,
              },
            ],
          }),
          ...createSEOData(
            builder,
            'Contact Us',
            'A page that allows users to contact the website owner.',
            'contact, form',
          ),
        ],
      }
    case SampleContentItemCodenames.firstFeatureItem:
      return {
        elements: [
          builder.textElement({
            element: {
              codename: 'title',
            },
            value: 'First Sample Feature',
          }),
          builder.textElement({
            element: {
              codename: 'body',
            },
            value:
              'This is the body of the first sample feature. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus suscipit consequat quam in mollis. Phasellus lectus dolor, porta vel ornare non, dapibus sit amet felis.',
          }),
          builder.assetElement({
            element: {
              codename: 'image',
            },
            value: [{ external_id: AssetExternalIds.sampleImage }],
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'link',
            },
            value: [
              {
                codename: SampleContentItemCodenames.googleExternalLink,
              },
            ],
          }),
        ],
      }
    case SampleContentItemCodenames.secondFeatureItem:
      return {
        elements: [
          builder.textElement({
            element: {
              codename: 'title',
            },
            value: 'Second Sample Feature',
          }),
          builder.textElement({
            element: {
              codename: 'body',
            },
            value:
              'This is the body of the second sample feature. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus suscipit consequat quam in mollis. Phasellus lectus dolor, porta vel ornare non, dapibus sit amet felis. Nulla vestibulum neque eget dolor elementum porttitor. Proin sit amet elementum ante, eu porttitor lorem. Vestibulum laoreet metus pellentesque porttitor fermentum. Sed molestie non nunc vel molestie. Donec vel tempor erat. Curabitur risus ante, lacinia sed risus id, finibus ullamcorper orci.',
          }),
          builder.assetElement({
            element: {
              codename: 'image',
            },
            value: [{ external_id: AssetExternalIds.sampleImage }],
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'link',
            },
            value: [
              {
                codename: SampleContentItemCodenames.internalPageLink,
              },
            ],
          }),
        ],
      }
    case SampleContentItemCodenames.features:
      return {
        elements: [
          builder.textElement({
            element: {
              codename: 'title',
            },
            value: 'Sample Features',
          }),
          builder.multipleChoiceElement({
            element: {
              codename: 'layout',
            },
            value: [
              {
                codename: 'columns',
              },
            ],
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'items',
            },
            value: [
              {
                codename: SampleContentItemCodenames.firstFeatureItem,
              },
              {
                codename: SampleContentItemCodenames.secondFeatureItem,
              },
            ],
          }),
        ],
      }
    case SampleContentItemCodenames.privacyPolicyPage:
      return {
        elements: [
          builder.textElement({
            element: {
              codename: 'title',
            },
            value: 'Privacy Policy',
          }),
          builder.urlSlugElement({
            element: {
              codename: 'slug',
            },
            mode: 'custom',
            value: '/privacy-policy',
          }),
          builder.customElement({
            element: {
              codename: 'is_url_valid',
            },
            value: '/privacy-policy',
          }),
          ...createSEOData(builder, 'Privacy Policy', 'A privacy policy.', 'privacy, policy'),
        ],
      }
    case SampleContentItemCodenames.footer:
      return {
        elements: [
          builder.textElement({
            element: {
              codename: 'title',
            },
            value: 'Footer',
          }),
          builder.assetElement({
            element: {
              codename: 'logo',
            },
            value: [{ external_id: AssetExternalIds.sampleLogoSvg }],
          }),
          builder.textElement({
            element: {
              codename: 'copyright',
            },
            value: `Copyright AKQA`,
          }),
          builder.textElement({
            element: {
              codename: 'mission_statement',
            },
            value: 'Our mission is to provide the best possible service to our clients.',
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'menu',
            },
            value: [
              {
                codename: SampleContentItemCodenames.menuGroup,
              },
            ],
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'social_links',
            },
            value: [
              {
                codename: SampleContentItemCodenames.facebookSocialLink,
              },
              {
                codename: SampleContentItemCodenames.instagramSocialLink,
              },
              {
                codename: SampleContentItemCodenames.linkedinSocialLink,
              },
            ],
          }),
          builder.textElement({
            element: {
              codename: 'contact_page_link_title',
            },
            value: 'Contact Us',
          }),
          builder.textElement({
            element: {
              codename: 'privacy_policy_page_link_title',
            },
            value: 'Privacy Policy',
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'privacy_policy_page',
            },
            value: [
              {
                codename: SampleContentItemCodenames.privacyPolicyPage,
              },
            ],
          }),
          builder.textElement({
            element: {
              codename: 'privacy_policy_link_format',
            },
            value: 'Check out our {link}',
          }),
        ],
      }
    case SampleContentItemCodenames.menuGroup:
      return {
        elements: [
          builder.customElement({
            element: {
              codename: 'title',
            },
            value: 'Sample Menu Group',
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'items',
            },
            value: [
              {
                codename: SampleContentItemCodenames.googleExternalLink,
              },
              {
                codename: SampleContentItemCodenames.internalPageLink,
              },
            ],
          }),
        ],
      }
    case SampleContentItemCodenames.header:
      return {
        elements: [
          builder.customElement({
            element: {
              codename: 'title',
            },
            value: 'Header',
          }),
          builder.textElement({
            element: {
              codename: 'site_name',
            },
            value: 'Site Name Info',
          }),
          builder.assetElement({
            element: {
              codename: 'logo',
            },
            value: [{ external_id: AssetExternalIds.sampleLogoSvg }],
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'menu',
            },
            value: [
              {
                codename: SampleContentItemCodenames.menuGroup,
              },
            ],
          }),
        ],
      }
    case SampleContentItemCodenames.newsLandingPage:
      return {
        elements: [
          builder.customElement({
            element: {
              codename: 'title',
            },
            value: 'News Landing Page',
          }),
          ...createSEOData(builder, 'News Landing Page', 'A landing page for news items.', 'news, articles'),
        ],
      }
    case SampleContentItemCodenames.newsListing:
      return {
        elements: [
          builder.textElement({
            element: {
              codename: 'heading',
            },
            value: 'Sample News Listing',
          }),
          builder.textElement({
            element: {
              codename: 'description',
            },
            value: 'This is a description for a sample news listing.',
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'category',
            },
            value: [
              {
                codename: SampleContentItemCodenames.category,
              },
            ],
          }),
        ],
      }
    case SampleContentItemCodenames.homePage:
      return {
        elements: [
          builder.customElement({
            element: {
              codename: 'title',
            },
            value: 'Home',
          }),
          builder.urlSlugElement({
            element: {
              codename: 'slug',
            },
            mode: 'custom',
            value: '/',
          }),
          builder.customElement({
            element: {
              codename: 'is_url_valid',
            },
            value: '/',
          }),
          ...createSEOData(builder, 'Home', 'The home page of the website', 'home, homepage'),
        ],
      }
    case SampleContentItemCodenames.homePageLink:
      return {
        elements: [
          builder.textElement({
            element: {
              codename: 'title',
            },
            value: 'Home Page',
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'reference_link',
            },
            value: [
              {
                codename: SampleContentItemCodenames.homePage,
              },
            ],
          }),
        ],
      }
    case SampleContentItemCodenames.contactUsPageLink:
      return {
        elements: [
          builder.textElement({
            element: {
              codename: 'title',
            },
            value: 'Contact Us',
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'reference_link',
            },
            value: [
              {
                codename: SampleContentItemCodenames.contactUsPage,
              },
            ],
          }),
        ],
      }
    case SampleContentItemCodenames.pageNotFoundMenu:
      return {
        elements: [
          builder.customElement({
            element: {
              codename: 'title',
            },
            value: 'Page Not Found Menu',
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'items',
            },
            value: [
              {
                codename: SampleContentItemCodenames.homePageLink,
              },
              {
                codename: SampleContentItemCodenames.contactUsPageLink,
              },
            ],
          }),
        ],
      }
    case SampleContentItemCodenames.notFoundPage:
      return {
        elements: [
          builder.customElement({
            element: {
              codename: 'title',
            },
            value: 'Page not found',
          }),
          builder.textElement({
            element: {
              codename: 'heading',
            },
            value: 'Oops! This page does not exist.',
          }),
          builder.textElement({
            element: {
              codename: 'body',
            },
            value:
              'The page you are looking for does not exist. Please check the URL and try again. Alternatively, you can visit the pages below.',
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'menu',
            },
            value: [
              {
                codename: SampleContentItemCodenames.pageNotFoundMenu,
              },
            ],
          }),
          builder.assetElement({
            element: {
              codename: 'image',
            },
            value: [{ external_id: AssetExternalIds.sampleImage }],
          }),
        ],
      }
    case SampleContentItemCodenames.relatedContent:
      return {
        elements: [
          builder.textElement({
            element: {
              codename: 'title',
            },
            value: 'Sample Related Content',
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'items',
            },
            value: [
              {
                codename: SampleContentItemCodenames.firstFeatureItem,
              },
              {
                codename: SampleContentItemCodenames.secondFeatureItem,
              },
            ],
          }),
        ],
      }
    case SampleContentItemCodenames.uiMessages:
      return {
        elements: [
          builder.customElement({
            element: {
              codename: 'title',
            },
            value: 'UI Messages',
          }),
          builder.textElement({
            element: {
              codename: 'language_name',
            },
            value: 'English',
          }),
          builder.textElement({
            element: {
              codename: 'home',
            },
            value: 'Home',
          }),
          builder.textElement({
            element: {
              codename: 'news',
            },
            value: 'News',
          }),
          builder.textElement({
            element: {
              codename: 'breadcrumb_back_link',
            },
            value: 'Back to {page}',
          }),
          builder.textElement({
            element: {
              codename: 'required_validation_error',
            },
            value: '{field} is a required field',
          }),
          builder.textElement({
            element: {
              codename: 'pattern_validation_error',
            },
            value: '{field} is invalid',
          }),
          builder.textElement({
            element: {
              codename: 'min_length_validation_error',
            },
            value: '{field} must be at least {min} letters',
          }),
          builder.textElement({
            element: {
              codename: 'max_length_validation_error',
            },
            value: '{field} must be less than {max} letters',
          }),
          builder.textElement({
            element: {
              codename: 'language_selector_prompt',
            },
            value: 'Change language',
          }),
          builder.textElement({
            element: {
              codename: 'share',
            },
            value: 'Share',
          }),
          builder.textElement({
            element: {
              codename: 'tweet',
            },
            value: 'Tweet',
          }),
          builder.textElement({
            element: {
              codename: 'copy_link',
            },
            value: 'Copy Link',
          }),
          builder.textElement({
            element: {
              codename: 'copied_to_clipboard',
            },
            value: 'Copied to clipboard',
          }),
          builder.textElement({
            element: {
              codename: 'download_link',
            },
            value: 'Download',
          }),
          builder.textElement({
            element: {
              codename: 'read_more',
            },
            value: 'Read more',
          }),
          builder.textElement({
            element: {
              codename: 'plural_days_ago',
            },
            value: '{daysDiff} days ago',
          }),
          builder.textElement({
            element: {
              codename: 'a_day_ago',
            },
            value: '{daysDiff} day ago',
          }),
          builder.textElement({
            element: {
              codename: 'today',
            },
            value: 'today',
          }),
          builder.textElement({
            element: {
              codename: 'by',
            },
            value: 'by',
          }),
          builder.textElement({
            element: {
              codename: 'view_all_news',
            },
            value: 'View all news',
          }),
          builder.textElement({
            element: {
              codename: 'result',
            },
            value: 'result',
          }),
          builder.textElement({
            element: {
              codename: 'results',
            },
            value: 'results',
          }),
          builder.textElement({
            element: {
              codename: 'search',
            },
            value: 'search',
          }),
          builder.textElement({
            element: {
              codename: 'search_results_for',
            },
            value: 'Search results for',
          }),
          builder.textElement({
            element: {
              codename: 'stats_details',
            },
            value: 'Showing {minResultIndex} to {maxResultIndex} of {nbHits} entries',
          }),
          builder.textElement({
            element: {
              codename: 'filter_by_category',
            },
            value: 'Filter by category',
          }),
          builder.textElement({
            element: {
              codename: 'filter_by_type',
            },
            value: 'Filter by type',
          }),
          builder.textElement({
            element: {
              codename: 'article',
            },
            value: 'Article',
          }),
          builder.textElement({
            element: {
              codename: 'page',
            },
            value: 'Page',
          }),
          builder.textElement({
            element: {
              codename: 'email',
            },
            value: 'Email',
          }),
          builder.textElement({
            element: {
              codename: 'load_more',
            },
            value: 'Load more',
          }),
        ],
      }
    case SampleContentItemCodenames.redirectEntry:
      return {
        elements: [
          builder.textElement({
            element: {
              codename: 'source',
            },
            value: '/redirect/homepage/:slug',
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'destination',
            },
            value: [
              {
                codename: SampleContentItemCodenames.homePage,
              },
            ],
          }),
          builder.multipleChoiceElement({
            element: {
              codename: 'is_permanent_redirect',
            },
            value: [
              {
                codename: 'no',
              },
            ],
          }),
        ],
      }
    case SampleContentItemCodenames.redirectsConfig:
      return {
        elements: [
          builder.customElement({
            element: {
              codename: 'title',
            },
            value: 'Redirects Config',
          }),
          builder.linkedItemsElement({
            element: {
              codename: 'items',
            },
            value: [
              {
                codename: SampleContentItemCodenames.redirectEntry,
              },
            ],
          }),
          builder.multipleChoiceElement({
            element: {
              codename: 'is_enabled',
            },
            value: [
              {
                codename: 'yes',
              },
            ],
          }),
        ],
      }
    default:
      return {
        elements: [],
      }
  }
}

const migration = async (): Promise<void> => {
  console.log('Adding data to mock content items...')

  for (const contentItem of Object.values(SampleContentItemCodenames)) {
    try {
      console.log(`Adding data to content item: ${contentItem}`)
      await apiClient
        .upsertLanguageVariant()
        .byItemCodename(contentItem)
        .byLanguageCodename(LanguageCodenames.english)
        .withData((builder) => buildContentData(builder, contentItem))
        .toPromise()
      console.log(`Created: ${contentItem}`)
    } catch (error) {
      console.error(`Error adding data to content item: ${contentItem}`, JSON.stringify(error))
    }
  }
}

export default migration
