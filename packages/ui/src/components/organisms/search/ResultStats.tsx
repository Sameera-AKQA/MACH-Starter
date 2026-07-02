'use client'

import type { StatsConnectorParams, StatsWidgetDescription } from 'instantsearch.js/es/connectors/stats/connectStats'
import connectStats from 'instantsearch.js/es/connectors/stats/connectStats'
import { useTranslations } from 'next-intl'
import { useConnector } from 'react-instantsearch'

import { ARTICLES_PER_PAGE } from '@repo/core/constants/general'

import { StatsVariant } from './StatsVariant'

export type UseStatsProps = StatsConnectorParams

export interface StatsProps extends UseStatsProps {
  variant?: StatsVariant
}

const ResultStats = (props: StatsProps): JSX.Element => {
  const { variant } = props
  const { nbHits, hitsPerPage, page } = useConnector<StatsConnectorParams, StatsWidgetDescription>(connectStats, props)
  const formatMessage = useTranslations()
  const resultTerms = nbHits > 1 ? formatMessage('results') : formatMessage('result')
  const numberResults = hitsPerPage ?? ARTICLES_PER_PAGE
  const minResultIndex = page * numberResults + 1
  const maxResultIndex = Math.min((page + 1) * numberResults, nbHits)
  const statsDetails = formatMessage('statsDetails', { minResultIndex, maxResultIndex, nbHits })
  const formattedStatsDetails = statsDetails.replace(
    /\d+/g,
    (match) => '<span class="font-medium">' + match + '</span>',
  )

  return variant === StatsVariant.showDetails ? (
    <p className="mb-3 text-center text-sm" dangerouslySetInnerHTML={{ __html: formattedStatsDetails }} />
  ) : (
    <p className="mb-6 text-base md:mb-4">
      {nbHits} {resultTerms}
    </p>
  )
}

export default ResultStats
