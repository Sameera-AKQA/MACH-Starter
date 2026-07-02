'use client'

import { ReactNode, use } from 'react'

type AsyncServerComponent<P> = (props: P) => Promise<ReactNode>

export function asyncServerComponentStory<P extends object>(
  Component: AsyncServerComponent<P>,
): (props: P) => JSX.Element {
  function AsyncServerComponentStory(props: P): JSX.Element {
    return use(Component(props)) as JSX.Element
  }

  return AsyncServerComponentStory
}
