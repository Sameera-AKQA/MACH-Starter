import { NotFoundProps } from '@repo/core/types'

import Image from '@repo/ui/components/atoms/image/Image'
import Link from '@repo/ui/components/atoms/link/Link'
import Heading from '@repo/ui/components/atoms/typography/Heading'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'

export default function NotFound({ heading, body, image, menu, previewDetails }: NotFoundProps): JSX.Element {
  return (
    <section className="bg-grey-50 -mx-4 flex flex-col items-center justify-center px-4 py-8 text-center md:-mx-6 md:p-24 lg:mx-0">
      {image && (
        <div className="mb-4 h-80 w-full" {...getPreviewEditTags(previewDetails, 'image')}>
          <Image {...image} layout="fill" objectFit="contain" className="h-full w-full" priority={true} />
        </div>
      )}
      <Heading as="h1" size="4xl" className="text-center" {...getPreviewEditTags(previewDetails, 'heading')}>
        {heading}
      </Heading>
      {body && (
        <Heading
          size="subheading"
          className="mt-2 whitespace-pre-line text-center"
          {...getPreviewEditTags(previewDetails, 'body')}
        >
          {body}
        </Heading>
      )}
      {menu?.items && (
        <>
          <p className="mt-6 text-center" {...getPreviewEditTags(menu.previewDetails, 'title')}>
            {menu.title}
          </p>
          <ul className="mt-2.5 flex space-x-4">
            {menu.items.map(({ title, href, previewDetails: itemPreviewDetails }, index) => (
              <li key={index}>
                <Link href={href} {...getPreviewEditTags(itemPreviewDetails, 'title')}>
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
