import { Meta, StoryObj } from '@storybook/react'

import { AssetLibraryProps } from '@repo/core/types'

import { asyncServerComponentStory } from '@repo/ui/utils/async-server-component-story'

import AssetLibrary from './AssetLibrary'

const meta: Meta<typeof AssetLibrary> = {
  title: 'organisms/AssetLibrary',
  component: asyncServerComponentStory(AssetLibrary),
}

export default meta

type Story = StoryObj<typeof AssetLibrary>

export const Default: Story = {
  args: {
    heading: 'Download info packs.',
    body: `Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eveniet expedita consectetur aspernatur, 
    repellendus omnis ullam dolorem incidunt dignissimos. Iure facilis dolores eum rem, sed odit odio, quaerat 
    reprehenderit cum voluptatum laudantium voluptates expedita vero quae quasi, incidunt laboriosam laborum. Maiores!
    Iure facilis dolores eum rem, sed odit odio, quaerat 
    reprehenderit cum voluptatum laudantium voluptates expedita vero quae quasi, incidunt laboriosam laborum. Maiores!`,
    assets: [
      {
        heading: 'Asset 2',
        body: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit.',
        file: {
          title: 'Google_Analytics_Training.pdf',
          fileSize: '2202010',
          fileName: 'Google_Analytics_Training.pdf',
          url: 'https://www.google.com/grants/education/Google_Analytics_Training.pdf',
        },
      },
      {
        heading: 'Asset 2',
        body: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit.',
        file: {
          title: 'Google_Analytics_Training.pdf',
          fileSize: '2202010',
          fileName: 'Google_Analytics_Training.pdf',
          url: 'https://www.google.com/grants/education/Google_Analytics_Training.pdf',
        },
      },
    ],
  } satisfies AssetLibraryProps,
}
