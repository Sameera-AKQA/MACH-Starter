'use client'

import { useDateFormatter } from '@react-aria/i18n'
import { useTranslations } from 'next-intl'

import { DATE_OPTIONS } from '@repo/core/constants/general'
import { IndexDocument } from '@repo/core/types'

import Link from '@repo/ui/components/atoms/link/Link'
import Heading from '@repo/ui/components/atoms/typography/Heading'

export interface SearchResultsProps {
  /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
  hit: any
}

const SearchResults = (props: SearchResultsProps): JSX.Element => {
  const formatMessage = useTranslations()
  const formatDate = useDateFormatter(DATE_OPTIONS)
  const { title, description, author, publishedDate, categoryName, content, url } = props.hit as IndexDocument
  const formattedDate = (publishedDate && formatDate.format(new Date(publishedDate))) || ''
  const body = description || content

  return (
    <>
      <Heading size="2xl">{title}</Heading>
      {(author || formattedDate || categoryName) && (
        <div className="mb-4 flex flex-wrap items-center text-sm">
          {author && (
            <p>
              {formatMessage('by')} {author},&nbsp;
            </p>
          )}
          {formattedDate && <p className="mr-4">{formattedDate}</p>}
          {categoryName && <p className="bg-grey-100 rounded-md px-2.5 py-0.5 text-xs">{categoryName}</p>}
        </div>
      )}
      {body && <p className="line-clamp-3 mb-4 text-base">{body}</p>}
      <Link href={url} className="text-primary-600 inline-flex items-center pb-1 text-xl font-semibold leading-none">
        {formatMessage('readMore')}
      </Link>
    </>
  )
}

export default SearchResults
