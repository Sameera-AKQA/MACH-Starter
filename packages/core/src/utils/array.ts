export function groupBy<T, TKey = string>(source: T[], keySelector: (item: T) => TKey): Map<TKey, T[]> {
  return source.reduce((group, current) => {
    const key = keySelector(current)
    group.set(key, [...(group.get(key) || []), current])
    return group
  }, new Map<TKey, T[]>())
}

export function indexBy<T, TKey = string>(source: T[], keySelector: (item: T) => TKey): Map<TKey, T> {
  return source.reduce((group, current) => {
    const key = keySelector(current)
    group.set(key, current)
    return group
  }, new Map<TKey, T>())
}
