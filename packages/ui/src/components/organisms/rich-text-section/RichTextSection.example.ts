import { RichTextDocumentNode } from '@repo/core/types'

export const SHORT_TEXT: RichTextDocumentNode = {
  type: 'document',
  content: [
    {
      type: 'h3',
      content: [
        {
          type: 'text',
          value: 'Heading',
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
            'Bacon ipsum dolor amet jowl pork loin cow alcatra short ribs prosciutto rump ribeye sirloin. Shankle biltong salami frankfurter, turkey pig pork pork belly jerky turducken. Rump doner drumstick, pork loin prosciutto flank ham. Boudin turducken t-bone frankfurter brisket salami ham hock leberkas corned beef.',
          marks: [],
        },
      ],
    },
  ],
}

export const LOTS_OF_TEXT: RichTextDocumentNode = {
  type: 'document',
  content: [
    {
      type: 'h3',
      content: [
        {
          type: 'text',
          value: 'Heading',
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
            'Bacon ipsum dolor amet jowl pork loin cow alcatra short ribs prosciutto rump ribeye sirloin. Shankle biltong salami frankfurter, turkey pig pork pork belly jerky turducken. Rump doner drumstick, pork loin prosciutto flank ham. Boudin turducken t-bone frankfurter brisket salami ham hock leberkas corned beef.',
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
            'Bacon ipsum dolor amet jowl pork loin cow alcatra short ribs prosciutto rump ribeye sirloin. Shankle biltong salami frankfurter, turkey pig pork pork belly jerky turducken. Rump doner drumstick, pork loin prosciutto flank ham. Boudin turducken t-bone frankfurter brisket salami ham hock leberkas corned beef.',
          marks: [],
        },
      ],
    },
    {
      type: 'h4',
      content: [
        {
          type: 'text',
          value: 'Subheading 1',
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
            'Bacon ipsum dolor amet jowl pork loin cow alcatra short ribs prosciutto rump ribeye sirloin. Shankle biltong salami frankfurter, turkey pig pork pork belly jerky turducken. Rump doner drumstick, pork loin prosciutto flank ham. Boudin turducken t-bone frankfurter brisket salami ham hock leberkas corned beef.',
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
            'Bacon ipsum dolor amet jowl pork loin cow alcatra short ribs prosciutto rump ribeye sirloin. Shankle biltong salami frankfurter, turkey pig pork pork belly jerky turducken. Rump doner drumstick, pork loin prosciutto flank ham. Boudin turducken t-bone frankfurter brisket salami ham hock leberkas corned beef.',
          marks: [],
        },
      ],
    },
    {
      type: 'h4',
      content: [
        {
          type: 'text',
          value: 'Subheading 2',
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
            'Bacon ipsum dolor amet jowl pork loin cow alcatra short ribs prosciutto rump ribeye sirloin. Shankle biltong salami frankfurter, turkey pig pork pork belly jerky turducken. Rump doner drumstick, pork loin prosciutto flank ham. Boudin turducken t-bone frankfurter brisket salami ham hock leberkas corned beef.',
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
            'Bacon ipsum dolor amet jowl pork loin cow alcatra short ribs prosciutto rump ribeye sirloin. Shankle biltong salami frankfurter, turkey pig pork pork belly jerky turducken. Rump doner drumstick, pork loin prosciutto flank ham. Boudin turducken t-bone frankfurter brisket salami ham hock leberkas corned beef.',
          marks: [],
        },
      ],
    },
  ],
}

export const RANDOM_LANDSCAPE_IMAGE = {
  url: 'https://picsum.photos/800/600',
  alt: 'Random image',
  contentType: 'image/jpeg',
  width: 800,
  height: 600,
}

export const RANDOM_PORTRAIT_IMAGE = {
  url: 'https://picsum.photos/600/800',
  alt: 'Random image',
  contentType: 'image/jpeg',
  width: 600,
  height: 800,
}
