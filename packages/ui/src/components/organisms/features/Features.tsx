import { FeaturesProps } from '@repo/core/types'

import Heading from '@repo/ui/components/atoms/typography/Heading'
import { ColumnFeatureTile, StackedFeatureTile } from '@repo/ui/components/molecules/feature-tile/FeatureTile'
import { getPreviewEditTags } from '@repo/ui/utils/live-preview'

export const isThreeColumn = (length: number, index: number): boolean => {
  return length > 2 && length % 2 === 1 && index > length - 3 - 1
}

export const isFirstRow = (length: number, index: number): boolean => {
  return index < (length === 3 ? 3 : 2)
}

const Features = ({ title, layout, items, isFirstComponent, previewDetails }: FeaturesProps): JSX.Element => {
  return (
    <section className="mb-12 md:mb-20">
      {title && (
        <Heading size="6xl" isFirstComponent={isFirstComponent} {...getPreviewEditTags(previewDetails, 'title')}>
          {title}
        </Heading>
      )}
      {layout === 'stacked' ? (
        items.map((item, index) => {
          return (
            <StackedFeatureTile
              {...item}
              isEvenNumber={index % 2 === 1}
              priorityImage={isFirstComponent && index === 0}
              key={index}
            />
          )
        })
      ) : layout === 'columns' ? (
        <div className="flex flex-wrap justify-between wrap">
          {items.map((item, index) => {
            return (
              <ColumnFeatureTile
                {...item}
                columnCount={isThreeColumn(items.length, index) ? 3 : 2}
                priorityImage={isFirstComponent && isFirstRow(items.length, index)}
                key={index}
              />
            )
          })}
        </div>
      ) : (
        <></>
      )}
    </section>
  )
}

export default Features
