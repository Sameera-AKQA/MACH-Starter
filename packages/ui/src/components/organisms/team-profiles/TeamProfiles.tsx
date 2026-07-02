import clsx from 'clsx'

import { TeamProfilesProps } from '@repo/core/types'

import Image from '@repo/ui/components/atoms/image/Image'
import Link from '@repo/ui/components/atoms/link/Link'
import Heading from '@repo/ui/components/atoms/typography/Heading'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'
import { maxWidth } from '@repo/ui/utils/screens'

const TeamProfiles = ({ title, body, profiles, isFirstComponent, previewDetails }: TeamProfilesProps): JSX.Element => {
  return (
    <div className="mb-12">
      {/* Team Section */}
      <div className="grid-cols-12 md:grid">
        <div className="col-span-12 mb-16">
          <Heading size="6xl" isFirstComponent={isFirstComponent} {...getPreviewEditTags(previewDetails, 'title')}>
            {title}
          </Heading>
          <Heading className="md:max-w-[56.25%]" size="subheading" {...getPreviewEditTags(previewDetails, 'body')}>
            {body}
          </Heading>
        </div>
        {profiles &&
          profiles.length > 0 &&
          profiles.map(
            ({ name, designation, bio, picture, link, previewDetails: profilePreviewDetails }, index, profiles) => {
              return (
                // Profile Card Container
                <div
                  key={`profile-card-${index}`}
                  className={clsx('col-span-12 grid-cols-12 md:grid', index !== profiles.length - 1 && 'mb-16')}
                >
                  {/* Card Image */}
                  <div className="col-span-4" {...getPreviewEditTags(profilePreviewDetails, 'picture')}>
                    <Image
                      className="h-[282px] md:mb-[45px] md:h-[384px]"
                      sizes={`${maxWidth.md} 100vw, 33vw`}
                      priority={isFirstComponent}
                      {...picture}
                    />
                  </div>
                  {/* Card Content */}
                  <div className="col-span-8 my-6 md:mx-8 md:my-0 md:mt-1 lg:mx-16">
                    <Heading size="4xl" className="mb-2" {...getPreviewEditTags(profilePreviewDetails, 'name')}>
                      {name}
                    </Heading>
                    {designation && (
                      <Heading
                        size="subheading"
                        className="mb-4 font-semibold"
                        {...getPreviewEditTags(profilePreviewDetails, 'designation')}
                      >
                        {designation}
                      </Heading>
                    )}
                    <p className="whitespace-pre-line text-lg" {...getPreviewEditTags(profilePreviewDetails, 'bio')}>
                      {bio}
                    </p>
                    {link && link.title && (
                      <Link
                        href={link.href}
                        intent="cta"
                        className="mt-8"
                        {...getPreviewEditTags(link.previewDetails, 'title')}
                      >
                        {link.title}
                      </Link>
                    )}
                  </div>
                </div>
              )
            },
          )}
      </div>
    </div>
  )
}

export default TeamProfiles
