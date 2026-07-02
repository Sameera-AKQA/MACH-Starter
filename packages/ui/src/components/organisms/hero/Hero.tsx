import { HeroProps } from '@repo/core/types'

import HeroHorizontal from './HeroHorizontal'
import HeroVertical from './HeroVertical'

const Hero = (props: HeroProps): JSX.Element => {
  const useHorizontalLayout: boolean = props.layout === 'columns'

  return (
    <div className="mb-12">{useHorizontalLayout ? <HeroHorizontal {...props} /> : <HeroVertical {...props} />}</div>
  )
}

export default Hero
