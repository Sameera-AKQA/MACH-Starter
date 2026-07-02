import { ContactDetailsProps } from '@repo/core/types'

import Link from '@repo/ui/components/atoms/link/Link'
import Heading from '@repo/ui/components/atoms/typography/Heading'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'

const ContactDetails = ({
  socialHeading,
  socialItems,
  addressHeading,
  address,
  email,
  previewDetails,
}: ContactDetailsProps): JSX.Element => {
  return (
    <div className="mb-16 pt-8 lg:mb-0 lg:pt-0">
      {socialHeading && (
        <Heading size="xl" {...getPreviewEditTags(previewDetails, 'socialHeading')}>
          {socialHeading}
        </Heading>
      )}
      {socialItems && socialItems.length > 0 && (
        <div className="mb-12 flex w-fit flex-col space-y-4">
          {socialItems.map((item, index) => {
            return (
              <Link intent="socialLink" key={`${item.title}-${index}`} href={item.href}>
                {'type' in item ? (
                  <svg className="mr-2 h-6 w-6 flex-shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <use fill="white" xlinkHref={`/images/brands.svg#${item.type}`} />
                  </svg>
                ) : (
                  <></>
                )}
                {item.title}
              </Link>
            )
          })}
        </div>
      )}
      {addressHeading && (
        <Heading size="xl" {...getPreviewEditTags(previewDetails, 'addressHeading')}>
          {addressHeading}
        </Heading>
      )}
      {(address || email) && (
        <address className="whitespace-pre-wrap break-words text-lg not-italic">
          {address && (
            <div className="mb-4" {...getPreviewEditTags(previewDetails, 'address')}>
              {address}
            </div>
          )}
          {email && (
            <Link href={`mailto:${email}`} {...getPreviewEditTags(previewDetails, 'email')}>
              {email}
            </Link>
          )}
        </address>
      )}
    </div>
  )
}

export default ContactDetails
