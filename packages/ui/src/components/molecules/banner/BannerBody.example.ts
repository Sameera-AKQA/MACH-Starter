import { RichTextDocumentNode } from '@repo/core/types/rich-text'

export const BANNER_BODY_NODE_EXAMPLE: RichTextDocumentNode = {
  type: 'document',
  content: [
    {
      type: 'p',
      content: [
        {
          type: 'text',
          value: 'Important Note! ',
          marks: ['bold'],
        },
        {
          type: 'text',
          value: 'Change a few things up and try submitting again.',
          marks: [],
        },
      ],
    },
    {
      type: 'p',
      content: [
        {
          type: 'text',
          value:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
          marks: [],
        },
      ],
    },
  ],
}
