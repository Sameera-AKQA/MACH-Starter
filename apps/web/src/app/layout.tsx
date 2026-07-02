import { Source_Sans_3 as SourceSans3 } from 'next/font/google'

import { DEFAULT_LOCALE } from '@repo/core/config/locales'

import '@app/styles/globals.css'

const sourceSans3 = SourceSans3({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-source-sans-3',
})

export default function RootLayout({ children }: { children: React.ReactNode }): JSX.Element {
  return (
    <html lang={DEFAULT_LOCALE} className={sourceSans3.variable}>
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="mask-icon" href="/safari-pinned-tab.svg" color="#1b3567" />
        <meta name="msapplication-TileColor" content="#ffffff" />
        <meta name="theme-color" content="#ffffff" />
      </head>
      <body className={sourceSans3.className}>{children}</body>
    </html>
  )
}
