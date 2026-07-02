import { ReactNode } from 'react'

import { WithPreviewDetails } from '@repo/core/types'

import Heading from '@repo/ui/components/atoms/typography/Heading'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'

export interface FormContainerProps extends WithPreviewDetails {
  title?: string
  description: string
  children: ReactNode
  isFirstComponent?: boolean
}
const FormContainer = ({
  title,
  description,
  children,
  isFirstComponent = false,
  previewDetails,
}: FormContainerProps): JSX.Element => {
  return (
    <section className="mb-12">
      {title && (
        <Heading
          size="5xl"
          isFirstComponent={isFirstComponent}
          className="mb-12"
          {...getPreviewEditTags(previewDetails, 'title')}
        >
          {title}
        </Heading>
      )}
      <Heading size="xl" {...getPreviewEditTags(previewDetails, 'description')}>
        {description}
      </Heading>
      {children}
    </section>
  )
}

export default FormContainer
