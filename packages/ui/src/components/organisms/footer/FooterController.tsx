import { LocalizedFooterData } from '@repo/core/types/navigation'

import Footer from '@repo/ui/components/organisms/footer/Footer'

interface FooterControllerProps {
  data: LocalizedFooterData
  locale: string
}

export default function FooterController({ data, locale }: FooterControllerProps): JSX.Element {
  const footerProps = data[locale]

  return (
    <div>
      <Footer {...footerProps} locale={locale} />
    </div>
  )
}
