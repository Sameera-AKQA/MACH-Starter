import { Meta, StoryObj } from '@storybook/react'

import { NotFoundProps } from '@repo/core/types'

import NotFound from './NotFound'

const meta: Meta<typeof NotFound> = {
  title: 'organisms/NotFound',
  component: NotFound,
}

export default meta

type Story = StoryObj<typeof NotFound>

const exampleProps: NotFoundProps = {
  locale: 'en',
  title: 'Page not found',
  heading: "Whoops! That page doesn't exist.",
  body: 'The link you followed may be broken, or the page may have been removed. If you typed it in manually, please check it and try again.',
  image: {
    alt: '',
    contentType: 'image/png',
    url: 'https://error404.fun/img/full-preview/1x/13.png',
    width: 1109,
    height: 789,
  },
  menu: {
    title: 'Here are some pages you can try instead:',
    items: [
      { title: 'Home', href: '/' },
      { title: 'Search', href: '/' },
      { title: 'Help', href: '/' },
      { title: 'Contact', href: '/' },
    ],
  },
}

export const FullExample: Story = {
  name: 'Full example',
  args: { ...exampleProps },
}

export const WithoutImage: Story = {
  name: 'Without image',
  args: { ...exampleProps, image: undefined },
}

export const WithoutMenu: Story = {
  name: 'Without menu',
  args: { ...exampleProps, menu: undefined },
}

export const WithoutImageOrMenu: Story = {
  name: 'Without image or menu',
  args: { ...exampleProps, image: undefined, menu: undefined },
}
