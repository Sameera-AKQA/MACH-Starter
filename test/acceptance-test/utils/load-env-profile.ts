import dotenv from 'dotenv'
import path from 'node:path'

import { applyVercelPreviewBaseUrls } from '../support/vercel-preview-url'
import { envOr } from './env'

/**
 * Load `test/acceptance-test/.env` (from `.env.template`) then `env-config/{ENV}.env`
 * (`local`, `sit`, `uat`, `prod`). `env-config/*` are committed profiles, not secrets.
 * Shell / CI variables always win (`override: false`).
 */
export function loadAutomationEnvProfile(): string {
  const packageRoot = path.join(__dirname, '..')

  dotenv.config({
    path: path.join(packageRoot, '.env'),
    override: false,
  })

  const environment = envOr('ENV', 'local').trim()

  dotenv.config({
    path: path.join(packageRoot, 'env-config', `${environment}.env`),
    override: false,
  })

  applyVercelPreviewBaseUrls()

  return environment
}
