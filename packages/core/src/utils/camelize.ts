/* eslint-disable @typescript-eslint/no-empty-object-type */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */

// Copied from https://github.com/kbrabrand/camelize-ts, because we can't use the ES Module in ts-node
// with small modifications to return recursive types
type CamelCase<S extends string> = S extends `${infer P1}_${infer P2}${infer P3}`
  ? CamelCase<`${P1}${Uppercase<P2>}${CamelCase<P3>}`>
  : S

export type Camelize<T> = {
  [K in keyof T as CamelCase<string & K>]: T[K] extends Array<infer U> | undefined
    ? U extends {} | undefined | null
      ? Array<Camelize<U>>
      : T[K]
    : T[K] extends {} | undefined | null
      ? Camelize<T[K]>
      : T[K]
}

type CamelizeWalkOptions = {
  preserveKeys: ReadonlySet<string>
}

function camelCase(str: string): string {
  return str.replace(/[_.-]+(\w|$)/g, (_, x: string) => {
    return x.toUpperCase()
  })
}

function walk(obj: any, options?: CamelizeWalkOptions): any {
  if (!obj || typeof obj !== 'object') return obj
  if (obj instanceof Date || obj instanceof RegExp) return obj
  if (Array.isArray(obj)) return obj.map((item) => walk(item, options))

  return Object.entries(obj).reduce((res: Record<string, any>, [key, value]) => {
    if (options?.preserveKeys.has(key)) {
      res[key] = value
      return res
    }

    res[camelCase(key)] = walk(value, options)
    return res
  }, {})
}

export function camelizePreservingKeys<T>(
  obj: T,
  preserveKeys: readonly string[],
): T extends string ? string : Camelize<T> {
  const options: CamelizeWalkOptions = { preserveKeys: new Set(preserveKeys) }

  return typeof obj === 'string' ? (camelCase(obj) as T extends string ? string : Camelize<T>) : walk(obj, options)
}

export default function camelize<T>(obj: T): T extends string ? string : Camelize<T> {
  return typeof obj === 'string' ? (camelCase(obj) as T extends string ? string : Camelize<T>) : walk(obj)
}

export function toSnakeCase(str: string): string {
  return str.replace(/([A-Z])/g, (_, c) => `_${c.toLowerCase()}`)
}
