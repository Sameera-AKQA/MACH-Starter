import clsx from 'clsx'
import { ReactNode } from 'react'

interface ThreeColumnLayoutProps {
  topContent?: ReactNode
  leftContent?: ReactNode
  rightContent?: ReactNode
  children: ReactNode
  className?: string
}

export default function ThreeColumnLayout({
  leftContent,
  rightContent,
  topContent,
  children,
  className,
}: ThreeColumnLayoutProps): JSX.Element {
  return (
    <div className={clsx('mx-auto grid-cols-4 gap-x-16 md:max-w-lg lg:grid lg:max-w-none', className)}>
      {topContent && (
        <>
          <div />
          <section className="col-span-2 mb-8 min-w-0 lg:mb-0">{topContent}</section>
          <div />
        </>
      )}
      <aside aria-label="left-panel" className="mb-8 min-w-0 lg:mb-0">
        {leftContent}
      </aside>
      <section className="col-span-2 mb-8 min-w-0 lg:mb-0">{children}</section>
      <aside aria-label="right-panel" className="min-w-0">
        {rightContent}
      </aside>
    </div>
  )
}
