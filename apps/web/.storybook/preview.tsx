import type { Preview } from '@storybook/react'
import { initialize, mswLoader } from 'msw-storybook-addon'
import { NextIntlClientProvider } from 'next-intl'

import { ImageContextProvider } from '@repo/ui/contexts/ImageContext'
import { PageContextProvider } from '@repo/ui/contexts/PageContext'

import uiMessagesJson from '@app/lib/__generated__/ui-messages.json'

import '../src/styles/globals.css'

initialize()

export default {
  loaders: [mswLoader],
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    backgrounds: {
      default: 'light',
      values: [
        {
          name: 'light',
          value: '#F8F8F8',
        },
        {
          name: 'dark',
          value: '#000000',
        },
        {
          name: 'lightblue',
          value: '#E7F1FA',
        },
      ],
    },
    nextjs: {
      appDirectory: true,
    },
  },
  decorators: [
    (Story, context) => {
      const locale = (context.parameters.locale as string) || 'en'
      const messages = uiMessagesJson[locale as keyof typeof uiMessagesJson] ?? uiMessagesJson.en

      return (
        <NextIntlClientProvider locale={locale} messages={messages}>
          <PageContextProvider siteName="Storybook" locale={locale} slug="/">
            <ImageContextProvider>
              {context.parameters.layout !== 'fullscreen' ? (
                <div className="container mx-auto">
                  <Story />
                </div>
              ) : (
                <Story />
              )}
            </ImageContextProvider>
          </PageContextProvider>
        </NextIntlClientProvider>
      )
    },
  ],
} as Preview
