import { useInstantSearch } from 'react-instantsearch'

import Heading from '@repo/ui/components/atoms/typography/Heading'

export interface NoResultFoundProps {
  noResultFoundText: string
}

function NoResultFound({ noResultFoundText }: NoResultFoundProps): JSX.Element {
  const { nbHits: total } = useInstantSearch().results ?? { nbHits: 0 }

  return (
    <>
      {!total && (
        <div className="flex w-full justify-center">
          <div className="mt-12 flex h-full w-full flex-col justify-center md:mt-0 md:min-h-[344px] md:max-w-5xl md:items-center md:text-center lg:min-h-[580px]">
            <Heading size="6xl" className="sm:mb-6">
              No results found
            </Heading>
            <p className="text-xl md:text-2xl">{noResultFoundText}</p>
          </div>
        </div>
      )}
    </>
  )
}

export default NoResultFound
