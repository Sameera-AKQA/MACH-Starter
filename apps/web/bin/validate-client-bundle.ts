import { existsSync, readFileSync } from 'node:fs'

import serverOnlyPackages from '../server-only-packages.json'

const CLIENT_ANALYSIS_FILE_PATHS = ['./.next/analyze/client.json', './.next/analyze/client.html']

function findPackages(content: string, packageNames: string[]) {
  // String comparison is the easiest way to do this,
  // and works with both JSON and HTML input
  return packageNames.filter((packageName) => content.includes(`node_modules/${packageName}`))
}

function fail(reason: string): never {
  console.error(reason)
  process.exit(1)
}

const analysisFilePath = CLIENT_ANALYSIS_FILE_PATHS.find((path) => existsSync(path))
if (!analysisFilePath) {
  fail(`Client analysis file (${CLIENT_ANALYSIS_FILE_PATHS.join(' or ')}) not found. Did bundle analyzer run?`)
}
const content = readFileSync(analysisFilePath, 'utf-8')

const foundPackages = findPackages(content, serverOnlyPackages)
if (foundPackages.length) {
  fail('Client bundle contains server-only packages: ' + foundPackages.join(', '))
}

console.info('No server-only packages found in client bundle.')
