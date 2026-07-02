import { IContentItemElements, Contracts, MultipleItemsQuery, ClientTypes } from '@kontent-ai/delivery-sdk'

import { PageContentType } from '@repo/core/types'
import camelize, { Camelize } from '@repo/core/utils/camelize'
import { isDefined } from '@repo/core/utils/guards'

import { NormalizedEntry, NormalizedFields, ResolvedContentItem } from './types/built-in'
import { ComponentItem } from './types/component-content-type'

export async function forLocales<T>(
  locales: readonly string[],
  fn: (locale: string) => Promise<T>,
): Promise<Record<string, T>> {
  const results = await Promise.all(
    locales.map(async (locale) => {
      const result = await fn(locale)
      return [locale, result] as const
    }),
  )
  return Object.fromEntries(results)
}

/**
 * Resolves and merges linked items directly into the items array
 * This makes linked items accessible directly where they're referenced
 */
export function resolveAndMergeLinkedItems(
  entry: Camelize<Contracts.IItemsWithModularContentContract>,
): ResolvedContentItem[] {
  const { items, modularContent } = entry

  if (!items) {
    return []
  }

  if (!modularContent) {
    return items
  }

  // Create a map of modular content for quick lookup
  const modularContentMap = new Map<string, ResolvedContentItem>()

  Object.entries(modularContent).forEach(([_codename, content]) => {
    // recursively resolve the linked items within the modular content (i.e. items within items)
    // and update the modularContentMap to include the resolved items
    _resolveAndMergeLinkedItems({ item: content, modularContent, modularContentMap })
  })

  // Process each item and resolve its linked items
  const results = items.map((item) => {
    const resolvedItem: ResolvedContentItem = { ...item }

    // resolve the linked items in the entry
    Object.entries(item.elements || []).forEach(([_key, element]) => {
      if (element?.type === 'modular_content' && element.value) {
        const linkedItemCodenames: string[] = Array.isArray(element.value)
          ? (element.value as string[])
          : [element.value as string]

        const resolvedLinkedItems = linkedItemCodenames
          .map(camelize)
          .map((codename) => modularContentMap.get(codename))
          .filter(isDefined)

        // replace the original value with the resolved linked items
        element.value = resolvedLinkedItems
      }
    })

    return resolvedItem
  })

  return results
}

/**
 * Recursively resolves and merges linked items within the modular content
 * @param item - The item to resolve and merge linked items within
 * @param modularContent - The modular content object that contains all the details of the linked items
 * @param modularContentMap - The map of modular content created, which will be updated accordingly
 * @returns void
 */
export function _resolveAndMergeLinkedItems({
  item,
  modularContent,
  modularContentMap,
}: {
  item: Camelize<Contracts.IContentItemContract>
  modularContent: Camelize<Contracts.IModularContentContract>
  modularContentMap: Map<string, ResolvedContentItem>
}): void {
  if (!modularContent) {
    return
  }

  Object.entries(item.elements || []).forEach(([_key, element]) => {
    // if the element is modular_content, and its value is not a string or an array of strings, ignore it as it has already run through resolveAndMergeLinkedItems
    if (
      element?.type === 'modular_content' &&
      (typeof element.value === 'string' ||
        (Array.isArray(element.value) && element.value.every((entry) => typeof entry === 'string')))
    ) {
      const linkedItemCodenames: string[] = Array.isArray(element.value) ? (element.value as string[]) : [element.value]
      const resolvedLinkedItems = linkedItemCodenames
        .map(camelize)
        .map((codename) => {
          if (!codename) return

          const resolvedItem = modularContent[codename]
          modularContentMap.set(codename, resolvedItem)
          return resolvedItem
        })
        .filter(isDefined)

      // replace the original value with the recursively resolved linked items
      element.value = resolvedLinkedItems
    }
  })

  modularContentMap.set(camelize(item.system.codename), item)
}

export function normalizeEntry<T extends IContentItemElements>(
  entry: ResolvedContentItem,
): NormalizedEntry<T> | undefined {
  const { elements, system } = entry
  if (!elements) {
    return
  }

  const mappedComponents = (elements.components?.value as Camelize<Contracts.IContentItemContract>[])?.map(mapEntry)

  return {
    ...elements,
    system,
    components: mappedComponents,
    contentType: getComponentName(entry) as PageContentType,
  } as NormalizedEntry<T>
}

function mapEntry(entry: Camelize<Contracts.IContentItemContract>): NormalizedFields<ComponentItem> {
  const { elements, system } = entry

  return {
    ...elements,
    componentName: getComponentName(entry),
    entryId: system.id,
  } as NormalizedFields<ComponentItem>
}

function getComponentName(component: Camelize<Contracts.IContentItemContract>): string {
  return camelize(component?.system.type) ?? ''
}

export function getIndexingParams(
  query: MultipleItemsQuery<ClientTypes>,
  publishedSince?: Date,
): MultipleItemsQuery<ClientTypes> {
  if (publishedSince) {
    query.greaterThanOrEqualFilter('system.last_modified', publishedSince.toISOString())
  }
  return query.containsFilter('elements.seo__no_index', ['no'])
}
