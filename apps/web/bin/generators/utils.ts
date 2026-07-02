import fs from 'fs'
import path from 'path'
import { exit } from 'process'

import { LOCALES } from '@repo/core/config/locales'
import { LocalizedGetter } from '@repo/core/types'

import rootdir from '../../rootdir'

export function generate<T>(name: string, filename: string, getter: LocalizedGetter<T>): void {
  const outputPath = path.resolve(rootdir, 'src/lib/__generated__', `${filename}.json`)

  console.log(`Generating ${name}...`)

  getter(LOCALES)
    .then((result) => {
      console.log(`Writing ${name} to file: ${outputPath}`)
      fs.writeFileSync(outputPath, `${JSON.stringify(result, null, 2)}\n`)
    })
    .catch((error) => {
      console.error(`Failed to generate ${name}:`, error)

      // If file already exists, keep existing content and continue
      if (fs.existsSync(outputPath)) {
        console.log(`Keeping existing ${name} file at: ${outputPath}`)
        return
      }

      // Only exit if there's no existing file
      console.error(`No existing ${name} file found at: ${outputPath}`)
      exit(1)
    })
}
