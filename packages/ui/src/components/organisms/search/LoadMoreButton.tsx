'use client'

import clsx from 'clsx'
import { useTranslations } from 'next-intl'
import { useInfiniteHits, useInstantSearch } from 'react-instantsearch'

import Button from '@repo/ui/components/atoms/button/Button'

import SearchLoader from './SearchLoader'
import { isLoading } from './utils'

export interface LoadMoreButtonProps {
  className?: string
}

function LoadMoreButton({ className = '' }: LoadMoreButtonProps): JSX.Element {
  const { results, isLastPage, showMore } = useInfiniteHits()
  const {
    nbHits: total,
    hitsPerPage,
    page: currentPage,
  } = results ?? { nbPages: 0, page: 0, hitsPerPage: 0, nbHits: 0 }
  const { status } = useInstantSearch()

  const formatMessage = useTranslations()
  const currentNumber = (currentPage + 1) * hitsPerPage

  return (
    <>
      {total > 0 && !isLastPage && !isLoading(status) && (
        <div className="text-center">
          <Button className={clsx('ld:mb-0 md:mb-4', className)} onClick={showMore}>
            <SearchLoader size={30}>{formatMessage('loadMore', { currentNumber, total })}</SearchLoader>
          </Button>
        </div>
      )}
    </>
  )
}

export default LoadMoreButton
