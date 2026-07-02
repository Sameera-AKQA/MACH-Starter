'use client'

import clsx from 'clsx'
import { useRef, useState } from 'react'

import { AccordionItem } from '@repo/core/types'

import ChevronVertical from '@repo/ui/components/atoms/icons/chevron-vertical/ChevronVertical'
import Heading from '@repo/ui/components/atoms/typography/Heading'
import RichText from '@repo/ui/components/molecules/rich-text/RichText'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'

interface AccordionPanelProps {
  item: AccordionItem
  isLast: boolean
}

const AccordionPanel = ({ item, isLast = false }: AccordionPanelProps): JSX.Element => {
  const { heading, body, previewDetails } = item

  const [expanded, setExpanded] = useState(false)
  const [height, setHeight] = useState('0px')
  const contentRef = useRef<HTMLDivElement>(null)

  const toggleAccordionItem = () => {
    setExpanded((previous) => !previous)
    if (typeof contentRef?.current?.scrollHeight !== 'undefined') {
      setHeight(expanded ? '0px' : `${(contentRef?.current?.scrollHeight + 1).toString()}px`)
    }
  }

  return (
    <li>
      <button
        className={clsx(
          !isLast && 'border-b border-current',
          'flex w-full cursor-pointer appearance-none items-center justify-between space-x-3 py-6',
        )}
        onClick={toggleAccordionItem}
      >
        <Heading size="lg" className="text-left" as="h3" {...getPreviewEditTags(previewDetails, 'heading')}>
          {heading}
        </Heading>
        <ChevronVertical className="transition-transform duration-500 ease-in-out" expanded={expanded} />
      </button>
      {body && (
        <div
          ref={contentRef}
          style={{ maxHeight: `${height}` }}
          className={clsx('transition-max-height overflow-hidden duration-500 ease-in-out')}
        >
          <div
            style={{ visibility: expanded ? 'visible' : 'hidden' }}
            className={clsx(
              isLast && 'border-t',
              !isLast && 'border-b',
              'border-current',
              'transition-visibility pt-8 pb-4 text-justify text-base duration-500 ease-in-out',
            )}
            {...getPreviewEditTags(previewDetails, 'content')}
          >
            <RichText node={body} />
          </div>
        </div>
      )}
    </li>
  )
}

export default AccordionPanel
