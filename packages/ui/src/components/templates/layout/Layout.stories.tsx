import { Meta, StoryObj } from '@storybook/react'
import clsx from 'clsx'
import { ReactNode } from 'react'

import { localizedFooterDataExample } from '@repo/ui/components/organisms/footer/Footer.example'
import FooterController from '@repo/ui/components/organisms/footer/FooterController'
import { localizedHeaderDataExample } from '@repo/ui/components/organisms/header/Header.example'
import HeaderController from '@repo/ui/components/organisms/header/HeaderController'

import Layout from './Layout'
import ThreeColumnLayout from './ThreeColumnLayout'

const meta: Meta<typeof Layout> = {
  title: 'templates/Layout',
  component: Layout,
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta

type Story = StoryObj<typeof Layout>

export const Blocks: Story = {
  name: 'Simple block view',

  args: {
    header: <Block className="bg-grey-900 text-white">Header</Block>,
    content: <Block className="bg-grey-100">Content</Block>,
    footer: <Block className="bg-grey-900 text-white">Footer</Block>,
  },
}

interface BlockProps {
  className?: string
  children: ReactNode
}

function Block({ className, children }: BlockProps) {
  return <div className={clsx('flex items-center justify-center p-8 text-xl', className)}>{children}</div>
}

export const LargeContent: Story = {
  name: 'With large content',

  args: {
    header: <Block className="bg-grey-900 text-white">Header</Block>,
    content: <Block className="bg-grey-100 h-screen">Content</Block>,
    footer: <Block className="bg-grey-900 text-white">Footer</Block>,
  },
}

export const Materialized: Story = {
  name: 'With materialized components',

  args: {
    header: (
      <HeaderController
        data={localizedHeaderDataExample}
        languageOptions={[
          { key: 'en', value: 'English' },
          { key: 'de', value: 'Deutsch' },
        ]}
      />
    ),
    content: <Block className="bg-grey-100">Content</Block>,
    footer: <FooterController data={localizedFooterDataExample} locale="en" />,
  },
}

export const ThreeColumn: Story = {
  args: {
    header: (
      <HeaderController
        data={localizedHeaderDataExample}
        languageOptions={[
          { key: 'en', value: 'English' },
          { key: 'de', value: 'Deutsch' },
        ]}
      />
    ),
    content: (
      <ThreeColumnLayout
        leftContent={<div className="bg-grey-100 min-h-screen">Left Content</div>}
        rightContent={<div className="bg-grey-100 min-h-screen">Right content</div>}
      >
        <div className="bg-grey-100 min-h-screen">Content</div>
      </ThreeColumnLayout>
    ),
    footer: <FooterController data={localizedFooterDataExample} locale="en" />,
  },
}
