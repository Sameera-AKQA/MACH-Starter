import Script from 'next/script'

import './globals.css'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>): JSX.Element {
  return (
    <html lang="en">
      <head>
        <Script
          src="https://app.kontent.ai/js-api/custom-element/v1/custom-element.min.js"
          strategy="beforeInteractive"
        />
      </head>
      <body>
        <div className="p-0.5">{children}</div>
      </body>
    </html>
  )
}
