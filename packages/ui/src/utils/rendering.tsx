import { ReactElement } from 'react'
import { createRoot } from 'react-dom/client'
import invariant from 'tiny-invariant'

export async function renderToStringInBrowser(element: ReactElement): Promise<string> {
  invariant(typeof window !== 'undefined', 'renderToStringInBrowser can only be called in a browser context')

  const div = document.createElement('div')
  const root = createRoot(div)

  return new Promise<string>((resolve) => {
    function callback(wrapper: HTMLDivElement | null) {
      if (wrapper) {
        resolve(wrapper.innerHTML)
      }
    }
    root.render(<div ref={callback}>{element}</div>)
  }).finally(() => root.unmount())
}
