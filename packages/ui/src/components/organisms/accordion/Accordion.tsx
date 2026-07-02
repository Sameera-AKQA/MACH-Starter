import { AccordionProps } from '@repo/core/types'

import Heading from '@repo/ui/components/atoms/typography/Heading'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'

import AccordionPanel from './AccordionPanel'

const Accordion = ({ items, title, isFirstComponent, previewDetails }: AccordionProps): JSX.Element => {
  return (
    <div className="mb-16 md:mb-24">
      {title && (
        <Heading size="5xl" isFirstComponent={isFirstComponent} {...getPreviewEditTags(previewDetails, 'title')}>
          {title}
        </Heading>
      )}
      <ul className={`bg-black text-white px-4 py-6 md:p-8`}>
        {items &&
          items.length > 0 &&
          items.map((item, index) => {
            return <AccordionPanel key={`accordion-item-${index}`} item={item} isLast={index === items.length - 1} />
          })}
      </ul>
    </div>
  )
}

export default Accordion
