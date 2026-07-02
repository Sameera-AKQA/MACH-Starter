import { sleep } from 'k6'

import { path, randomThink } from '../../lib/config.ts'
import { getPage } from '../../lib/http.ts'

// Journey: Home -> Contact us, with think time between steps.
export function contact(): void {
  getPage(path('/'), 'home')
  sleep(randomThink())

  getPage(path('/contact-us'), 'contact-us')
  sleep(randomThink())
}
