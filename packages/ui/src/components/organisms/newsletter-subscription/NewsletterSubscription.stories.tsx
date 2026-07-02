import { Meta, StoryObj } from '@storybook/react'

import NewsletterSubscription from './NewsletterSubscription'

const meta: Meta<typeof NewsletterSubscription> = {
  /* 👇 The title prop is optional.
   * See https://storybook.js.org/docs/react/configure/overview#configure-story-loading
   * to learn how to generate automatic titles
   */
  title: 'organisms/NewsletterSubscription',
  component: NewsletterSubscription,
  parameters: {
    backgrounds: {
      default: 'grey',
      values: [{ name: 'grey', value: '#E5E7EB' }],
    },
  },
}

export default meta

type Story = StoryObj<typeof NewsletterSubscription>

export const Success: Story = {
  args: {
    title: 'Connect with us to start the conversation',
    description:
      'Stay up to date with the roadmap progress, announcements and global change feel free to sign up with your email.',
    emailInputPlaceholder: 'Email',
    primaryButtonText: 'Submit',
    privacyPolicyText: 'We care about the protection of your data. Read our',
    privacyPolicyPageLink: {
      title: 'Privacy Policy',
      href: '/privacy-policy',
    },
    successMessage: 'Successfully subscribes to channel',
    errorMessage: 'Unexpected error has occurred. Please try again.',
  },
}
