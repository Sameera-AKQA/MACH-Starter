import MapFilterButton from './MapFilterButton'

export interface MapFilterItem {
  title: string
}

export interface MapFilterListProps<TItem extends MapFilterItem> {
  items: TItem[]
  selectedItem?: TItem
  onSelectItem(item?: TItem): void
  includeAllLocationsOption?: boolean
  allLocationsLabel?: string
}

export default function MapFilterList<TItem extends MapFilterItem = MapFilterItem>({
  items,
  selectedItem,
  onSelectItem,
  includeAllLocationsOption = false,
  allLocationsLabel,
}: MapFilterListProps<TItem>): JSX.Element {
  function onItemClicked(item?: TItem) {
    onSelectItem(selectedItem !== item ? item : undefined)
  }
  return (
    <ul className="flex flex-wrap w-full -mt-5 -ml-3 overflow-hidden border-grey-200 lg:m-0 lg:max-w-xs lg:flex-col lg:items-stretch lg:rounded-md lg:border xl:max-w-sm">
      {includeAllLocationsOption && allLocationsLabel ? (
        <li className="inline-block mt-5 ml-3 border-grey-200 last:border-0 lg:m-0 lg:border-b">
          <MapFilterButton
            title={allLocationsLabel}
            isActive={!selectedItem}
            onClick={() => onItemClicked(undefined)}
          />
        </li>
      ) : null}
      {items.map((item) => (
        <li key={item.title} className="inline-block mt-5 ml-3 border-grey-200 last:border-0 lg:m-0 lg:border-b">
          <MapFilterButton title={item.title} isActive={item === selectedItem} onClick={() => onItemClicked(item)} />
        </li>
      ))}
    </ul>
  )
}
