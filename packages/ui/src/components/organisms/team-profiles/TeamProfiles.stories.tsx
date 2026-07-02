import { Meta, StoryObj } from '@storybook/react'

import TeamProfiles from './TeamProfiles'

const meta: Meta<typeof TeamProfiles> = {
  title: 'organisms/TeamProfiles',
  component: TeamProfiles,
}

export default meta

type Story = StoryObj<typeof TeamProfiles>

export const Default: Story = {
  args: {
    title: 'Board of Directors',
    body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut ac auctor purus. Integer augue enim, pulvinar a pretium non.',
    profiles: [
      {
        name: 'Jane Doe',
        designation: 'Director',
        bio: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
        Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,       
        \nIt has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. 
        It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, 
        and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
        \nContrary to popular belief, Lorem Ipsum is not simply random text`,
        picture: {
          url: 'https://picsum.photos/id/1025/384/384',
          alt: 'Jane Doe',
          contentType: 'image/png',
          width: 384,
          height: 384,
        },
      },
      {
        name: 'John Doe',
        designation: 'Director',
        bio: `Cat ipsum dolor sit amet, run around the house at 4 in the morning human is in bath tub, emergency! drowning! meooowww!, 
            yet the door is opening! how exciting oh, it's you, meh.
            \nShove bum in owner's face like camera lens sit in a box for hours yet snob you for another person love yet cough hairball on conveniently placed pants don't nosh on the birds. 
            Dream about hunting birds.`,
        picture: {
          url: 'https://picsum.photos/id/1074/384/384',
          alt: 'John Doe',
          contentType: 'image/png',
          width: 384,
          height: 384,
        },
      },
    ],
  },
}

export const WithLink: Story = {
  args: {
    title: 'Board of Directors',
    body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut ac auctor purus. Integer augue enim, pulvinar a pretium non.',
    profiles: [
      {
        name: 'Jane Doe',
        bio: `Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
        Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,        
        \nIt has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. 
        It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, 
        and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.
        \nContrary to popular belief, Lorem Ipsum is not simply random text`,
        picture: {
          url: 'https://picsum.photos/id/1025/384/384',
          alt: 'Jane Doe',
          contentType: 'image/png',
          width: 384,
          height: 384,
        },
        link: {
          title: 'Sample link',
          href: '#',
        },
      },
      {
        name: 'John Doe',
        bio: `Cat ipsum dolor sit amet, run around the house at 4 in the morning human is in bath tub, emergency! drowning! meooowww!, 
            yet the door is opening! how exciting oh, it's you, meh.
            \nShove bum in owner's face like camera lens sit in a box for hours yet snob you for another person love yet cough hairball on conveniently placed pants don't nosh on the birds. 
            Dream about hunting birds.`,
        picture: {
          url: 'https://picsum.photos/id/1074/384/384',
          alt: 'John Doe',
          contentType: 'image/png',
          width: 384,
          height: 384,
        },
        link: {
          title: 'Sample link',
          href: '#',
        },
      },
    ],
  },
}
