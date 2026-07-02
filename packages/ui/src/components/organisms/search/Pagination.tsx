import { Pagination as AlgoliaPagination } from 'react-instantsearch'

export interface PaginationProps {
  numberOfPages: number
  pageNumber: number
  showFirst?: boolean
  showLast?: boolean
  // number of pages display before and after the current page
  // total page in pagination = 2 * padding + 1
  padding?: number
}

const Pagination = ({
  numberOfPages,
  pageNumber,
  showFirst = false,
  showLast = false,
  padding = 2,
}: PaginationProps): JSX.Element => {
  if (numberOfPages <= 1) {
    return <></>
  }

  return (
    <AlgoliaPagination
      classNames={{
        root: 'mx-auto block w-fit',
        selectedItem: 'bg-grey-900 text-white',
        item: 'px-3 py-1.5 text-grey-900',
        nextPageItem: 'rounded-r-md',
        previousPageItem: 'rounded-l-md',
        list: 'flex divide-x border divide-grey-300 rounded-md border-grey-300',
      }}
      showFirst={showFirst}
      showLast={showLast}
      showPrevious={pageNumber != 0}
      showNext={pageNumber < numberOfPages - 1}
      padding={padding}
    />
  )
}

export default Pagination
