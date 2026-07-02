import Link from '@repo/ui/components/atoms/link/Link'

interface PagingProps {
  pageNumber: number
  pageCount: number
  getUrl: (targetPageNumber: number) => string
}

const Paging = ({ pageCount, pageNumber, getUrl }: PagingProps): JSX.Element => {
  const MAX_PAGE_COUNT = 5
  const pagingCount = Math.min(pageCount, MAX_PAGE_COUNT)
  const maxPage = Math.min(pageNumber + 2, pageCount)
  const minPage = Math.max(maxPage - MAX_PAGE_COUNT + 1, 1)

  return pageCount > 1 ? (
    <div className="mx-auto block w-fit divide-x divide-grey-300 rounded-md border border-grey-300">
      {pageNumber > 1 && (
        <Link href={getUrl(pageNumber - 1)} intent="paging">
          Previous
        </Link>
      )}
      {[...Array<number>(pagingCount)].map((_page, index) => {
        const pageNo = index + minPage
        const selected = pageNumber === pageNo
        return (
          <Link
            href={getUrl(pageNo)}
            key={`page-${pageNo}`}
            intent="paging"
            textColorOverride={selected ? 'bg-grey-900 text-white' : undefined}
          >
            {pageNo}
          </Link>
        )
      })}
      {pageNumber < pageCount && (
        <Link intent="paging" href={getUrl(pageNumber + 1)}>
          Next
        </Link>
      )}
    </div>
  ) : (
    <></>
  )
}

export default Paging
