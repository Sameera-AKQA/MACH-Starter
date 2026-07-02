import minimist from 'minimist'
import path from 'path'
import { exit } from 'process'

import '../setup-env'

import { LOCALES } from '@repo/core/config/locales'
import { generateRedirects } from '@repo/core/utils/generators'

import { contentAdapter } from '@app/lib/config/content'

import rootdir from '../../rootdir'

/* 
  ************ Website redirects ********
  This function reads a next.config.js file,
  injects a list of the redirects configs and  
  saves the changes to the required output file.

  A copy of the original file is preserved when
  a backup file is passed.

  As part of the CI/CD pipeline, 
  the file generated as the output should be used for the build
  
  The list of redirects are coming from CMS 
  and will be added to the config file in a format alike the follwoing:

  `  async redirects() {
        return [
                {
                  source: '/some-path/:slug*',
                  destination: '/thenew/path',
                  permanent: false,
                },
                {
                  source: '/something-else',
                  destination: '/',
                  permanent: false,
                },
              ]}`

  Ref: https://nextjs.org/docs/pages/api-reference/next-config-js/redirects
*/

interface Args {
  inputFileName?: string
  outputFileName?: string
  backupFileName?: string
}

const args = minimist<Args>(process.argv.slice(2), {
  string: ['inputFileName', 'outputFileName', 'backupFileName'],
  alias: {
    'input-file': 'inputFileName',
    'output-file': 'outputFileName',
    'backup-file': 'backupFileName',
    'input-file-name': 'inputFileName',
    'output-file-name': 'outputFileName',
    'backup-file-name': 'backupFileName',
    inputFile: 'inputFileName',
    outputFile: 'outputFileName',
    backupFile: 'backupFileName',
  },
}) as Args

const inputFileName = args.inputFileName || 'next.config.js'
const outputFileName = args.outputFileName || 'next.redirects.config.js'
const backupFileName = args.backupFileName || undefined

const inputPath = path.resolve(rootdir, inputFileName)
const outputPath = path.resolve(rootdir, outputFileName)
const backupPath = backupFileName ? path.resolve(rootdir, backupFileName) : undefined

contentAdapter
  .getRedirectRules(LOCALES as string[])
  .then((rules) => generateRedirects(inputPath, outputPath, backupPath, rules))
  .catch((error) => {
    console.error(error)
    exit(1)
  })
