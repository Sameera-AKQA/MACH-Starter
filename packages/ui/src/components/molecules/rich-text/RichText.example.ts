import { RichTextDocumentNode } from '@repo/core/types/rich-text'

export const RICH_TEXT_EXAMPLE: RichTextDocumentNode = {
  type: 'document',
  content: [
    {
      type: 'p',
      content: [
        {
          type: 'text',
          value: 'Simple paragraph',
          marks: [],
        },
      ],
    },
    {
      type: 'p',
      align: 'center',
      content: [
        {
          type: 'text',
          value: 'Centred paragraph',
          marks: [],
        },
      ],
    },
    {
      type: 'h1',
      content: [
        {
          type: 'text',
          value: 'Heading 1',
          marks: [],
        },
      ],
    },
    {
      type: 'h2',
      content: [
        {
          type: 'text',
          value: 'Heading 2',
          marks: [],
        },
      ],
    },
    {
      type: 'h3',
      content: [
        {
          type: 'text',
          value: 'Heading 3',
          marks: [],
        },
      ],
    },
    {
      type: 'h4',
      content: [
        {
          type: 'text',
          value: 'Heading 4',
          marks: [],
        },
      ],
    },
    {
      type: 'h5',
      content: [
        {
          type: 'text',
          value: 'Heading 5',
          marks: [],
        },
      ],
    },
    {
      type: 'h6',
      content: [
        {
          type: 'text',
          value: 'Heading 6',
          marks: [],
        },
      ],
    },
    {
      type: 'blockquote',
      content: [
        {
          type: 'text',
          value: 'Block quote',
          marks: [],
        },
      ],
    },
    {
      type: 'code',
      language: 'typescript',
      content: [
        {
          type: 'text',
          value: 'interface CodeSnippet {\n  text: string\n}',
          marks: [],
        },
      ],
    },
    {
      type: 'p',
      content: [
        {
          type: 'text',
          value: 'All the formatting',
          marks: ['bold', 'italic', 'underline', 'strikethrough'],
        },
      ],
    },
    {
      type: 'ol',
      content: [
        {
          type: 'li',
          content: [
            {
              type: 'text',
              value: 'Ordered',
              marks: [],
            },
          ],
        },
        {
          type: 'li',
          content: [
            {
              type: 'text',
              value: 'List',
              marks: [],
            },
          ],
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
              value: 'Unordered',
              marks: [],
            },
          ],
        },
        {
          type: 'li',
          content: [
            {
              type: 'text',
              value: 'List',
              marks: [],
            },
          ],
        },
      ],
    },
    {
      type: 'embeddedAsset',
      assetId: 'blteac193fb80550f7e',
      asset: {
        contentType: 'image/jpeg',
        alt: 'Random image',
        url: 'https://picsum.photos/1280/720',
        fileName: '210604_kidsatschool.jpg',
      },
      href: 'https://www.google.com',
      caption: 'Kids from our education program',
    },
    {
      type: 'embeddedAsset',
      assetId: 'bltd157fffcbf8642a7',
      asset: {
        contentType: 'application/pdf',
        alt: 'Alt text',
        fileName: 'Google_Analytics_Training.pdf',
        url: 'https://www.google.com/grants/education/Google_Analytics_Training.pdf',
      },
      caption: 'Modern Slavery statement',
    },
    {
      type: 'p',
      content: [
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
          value: '',
          marks: [],
        },
        {
          type: 'hyperlink',
          href: 'https://www.google.com',
          content: [
            {
              type: 'text',
              value: 'Plain link ',
              marks: [],
            },
          ],
        },
        {
          type: 'text',
          value: 'and ',
          marks: [],
        },
        {
          type: 'entryHyperlink',
          href: '/',
          entryId: 'blt4ec179b67fafba03',
          contentType: 'landingPage',
          content: [
            {
              type: 'text',
              value: 'Entry link',
              marks: [],
            },
          ],
        },
        {
          type: 'text',
          value: ' and ',
          marks: [],
        },
        {
          type: 'assetHyperlink',
          href: 'https://picsum.photos/1280/730',
          assetId: 'blt757cf19eac2e15a9',
          content: [
            {
              type: 'text',
              value: 'Asset link',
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
      id: 'some-id',
      content: [
        {
          type: 'text',
          value: 'Section with id and class',
          marks: [],
        },
      ],
    },
    {
      type: 'p',
      content: [
        {
          type: 'text',
          value: '',
          marks: [],
        },
      ],
    },
    {
      type: 'table',
      align: 'left',
      content: [
        {
          type: 'thead',
          align: 'right',
          content: [
            {
              type: 'tr',
              align: 'right',
              content: [
                {
                  type: 'th',
                  content: [
                    {
                      type: 'p',
                      content: [
                        {
                          type: 'text',
                          value: 'Category',
                          marks: [],
                        },
                      ],
                    },
                  ],
                },
                {
                  type: 'th',
                  align: 'right',
                  content: [
                    {
                      type: 'p',
                      align: 'right',
                      content: [
                        {
                          type: 'text',
                          value: 'Number',
                          marks: [],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: 'tbody',
          align: 'left',
          content: [
            {
              type: 'tr',
              align: 'left',
              content: [
                {
                  type: 'td',
                  align: 'left',
                  content: [
                    {
                      type: 'p',
                      align: 'left',
                      content: [
                        {
                          type: 'text',
                          value: 'One',
                          marks: [],
                        },
                      ],
                    },
                  ],
                },
                {
                  type: 'td',
                  align: 'right',
                  content: [
                    {
                      type: 'p',
                      align: 'right',
                      content: [
                        {
                          type: 'text',
                          value: '1234',
                          marks: [],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              type: 'tr',
              align: 'left',
              content: [
                {
                  type: 'td',
                  align: 'left',
                  content: [
                    {
                      type: 'p',
                      align: 'left',
                      content: [
                        {
                          type: 'text',
                          value: 'Two',
                          marks: [],
                        },
                      ],
                    },
                  ],
                },
                {
                  type: 'td',
                  align: 'right',
                  content: [
                    {
                      type: 'p',
                      align: 'right',
                      content: [
                        {
                          type: 'text',
                          value: '5678',
                          marks: [],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      type: 'p',
      content: [
        {
          type: 'text',
          value: '',
          marks: [],
        },
      ],
    },
    {
      type: 'hr',
    },
    {
      type: 'p',
      content: [
        {
          type: 'text',
          value: '',
          marks: [],
        },
      ],
    },
  ],
}
