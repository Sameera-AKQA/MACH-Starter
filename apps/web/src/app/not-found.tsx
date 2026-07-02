import Link from 'next/link'

import Heading from '@repo/ui/components/atoms/typography/Heading'

export default function RootNotFound(): JSX.Element {
  return (
    <html lang="en">
      <body>
        <section className="flex min-h-screen flex-col items-center justify-center bg-grey-50 px-4 py-8 text-center">
          <Heading as="h1" size="4xl" className="text-center">
            Page Not Found
          </Heading>
          <Heading size="subheading" className="mt-2 text-center">
            The page you are looking for does not exist.
          </Heading>
          <Link href="/" className="mt-6 rounded-lg bg-brightblue px-5 py-3.5 font-bold text-white">
            Go to Homepage
          </Link>
        </section>
      </body>
    </html>
  )
}
