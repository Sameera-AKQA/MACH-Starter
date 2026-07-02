import type { Meta, StoryObj } from '@storybook/react'

import Button from '@repo/ui/components/atoms/button/Button'
import Image from '@repo/ui/components/atoms/image/Image'

import AnimationWrapper from './AnimationWrapper'

const meta: Meta<typeof AnimationWrapper> = {
  title: 'atoms/AnimationWrapper',
  component: AnimationWrapper,
}

export default meta

type Story = StoryObj<typeof AnimationWrapper>

export const FadeIn: Story = {
  args: {
    animation: 'fadeIn',
    delay: 200,
    children: <div className="text-xl">Fade In</div>,
  },
}

export const SlideUp: Story = {
  args: {
    animation: 'slideUp',
    delay: 200,
    children: <div className="text-xl">Slide Up</div>,
  },
}

export const SlideUpLineByLine: Story = {
  args: {
    delay: 200,
    animation: 'slideUpLineByLine',
    children: 'Line by line animation lorem ipsum dolor sit amet',
  },
  decorators: [
    (Story) => (
      <div className="w-40 text-xl">
        <Story />
      </div>
    ),
  ],
}

export const Glow: Story = {
  args: {
    animation: 'glow',
    children: <Button intent="form">Glow</Button>,
    className: 'w-28 rounded-5xl bg-brightblue bg-gradient-glow-brightblue rounded-lg',
  },
  parameters: {
    backgrounds: {
      default: 'dark',
    },
  },
}

export const ScaleUp: Story = {
  args: {
    animation: 'scaleUp',
    delay: 200,
    children: (
      <div className="flex items-center justify-center">
        <Image url="https://placehold.co/160x160" alt="Image" width={160} height={160} className="w-40 h-40" />
      </div>
    ),
  },
}

export const MoveWithCursor: Story = {
  args: {
    animation: 'moveWithCursor',
    className: 'w-full h-full flex items-center justify-center',
    children: <Button intent="form">Move cursor around</Button>,
  },
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <div className="h-screen overflow-hidden">
        <Story />
      </div>
    ),
  ],
}

export const moveWithCursorOpposite: Story = {
  args: {
    animation: 'moveWithCursorOpposite',
    className: 'w-full h-full flex items-center justify-center',
    children: <Button intent="form">Move cursor around</Button>,
  },
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <div className="h-screen overflow-hidden">
        <Story />
      </div>
    ),
  ],
}

export const SkeletonPulse: Story = {
  args: {
    animation: 'skeletonPulse',
    children: <div className="rounded-xl bg-white w-fit p-5">Skeleton Pulse</div>,
  },
}
