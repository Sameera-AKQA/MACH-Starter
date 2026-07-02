import { SocialLink } from '@repo/core/types'

const SocialIcon = ({ href, title, type }: SocialLink): JSX.Element => {
  return (
    <a href={href} className="hover:text-primary-600" target="blank">
      <svg className="h-7 w-7" role="img">
        <title>{title}</title>
        <use xlinkHref={`/images/brands.svg#${type}`} />
      </svg>
    </a>
  )
}

export default SocialIcon
