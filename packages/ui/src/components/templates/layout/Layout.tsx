import { ReactNode } from 'react'

interface LayoutProps {
  header: ReactNode
  content: ReactNode
  footer: ReactNode
}

export default function Layout({ header, content, footer }: LayoutProps): JSX.Element {
  return (
    <div className="mx-4 md:mx-6">
      <div className="container mx-auto grid min-h-screen grid-rows-layout">
        {header}
        <main className="min-w-0 pt-8 lg:pt-12">{content}</main>
        {footer}
      </div>
    </div>
  )
}
