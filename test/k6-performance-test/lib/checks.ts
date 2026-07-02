import { check } from 'k6'
import { RefinedResponse, ResponseType } from 'k6/http'

// Shared response checks. `name` is used so failed checks are readable in output.

type Response = RefinedResponse<ResponseType | undefined>

export function checkPage(res: Response, name: string): boolean {
  return check(res, {
    [`${name}: status is 200`]: (r) => r.status === 200,
    [`${name}: non-empty body`]: (r) => !!r.body && String(r.body).length > 0,
  })
}

export function checkApi(res: Response, name: string): boolean {
  return check(res, {
    [`${name}: status is 200`]: (r) => r.status === 200,
    [`${name}: JSON content-type`]: (r) => String(r.headers['Content-Type'] || '').includes('application/json'),
  })
}
