import { RichTextDocumentNode } from '@repo/core/types/rich-text'

export const ACCORDION_ITEM_NODE_EXAMPLE: RichTextDocumentNode = {
  type: 'document',
  content: [
    {
      type: 'p',
      content: [
        {
          type: 'text',
          value: 'External link ',
          marks: [],
        },
        {
          type: 'hyperlink',
          href: 'https://www.google.com',
          content: [
            {
              type: 'text',
              value: 'Google',
              marks: [],
            },
          ],
        },
        {
          type: 'text',
          value: '',
          marks: [],
        },
      ],
    },
    {
      type: 'p',
      content: [
        {
          type: 'text',
          value: 'Internal link ',
          marks: [],
        },
        {
          type: 'entryHyperlink',
          href: '/',
          entryId: 'blt3d07cf15bb3c2ddc',
          contentType: 'landingPage',
          content: [
            {
              type: 'text',
              value: 'Home',
              marks: [],
            },
          ],
        },
        {
          type: 'text',
          value: '',
          marks: [],
        },
      ],
    },
    {
      type: 'ul',
      content: [
        {
          type: 'li',
          content: [
            {
              type: 'text',
              value: 'Item1',
              marks: [],
            },
          ],
        },
        {
          type: 'li',
          content: [
            {
              type: 'text',
              value: 'Item2',
              marks: [],
            },
          ],
        },
        {
          type: 'li',
          content: [
            {
              type: 'text',
              value: 'Item3',
              marks: [],
            },
          ],
        },
      ],
    },
  ],
}
