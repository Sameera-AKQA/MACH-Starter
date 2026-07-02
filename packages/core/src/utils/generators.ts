import fs from 'fs'

import { RedirectRule } from '../types'

// Regex expression to find out the 'redirects config' section within the input file
const redirectsConfigRegex = /async\s+redirects\s*\(\)\s*{\s*return\s*\[([^]*?)\]\s*},/s

export const generateRedirects = (
  inputPath: fs.PathOrFileDescriptor,
  outputPath: fs.PathOrFileDescriptor,
  backupPath: fs.PathOrFileDescriptor | undefined,
  rules: RedirectRule[],
): void => {
  console.log('Generating website redirects...')

  // When there are not redirects set, config file remain as is
  if (!rules || rules.length <= 0) {
    console.log('No redirection rules set, leaving the config file as is...')
    return
  }

  console.log('Redirection rules were found: ')
  console.log(rules)

  //Stringified CMS rules to include in the config file
  const redirectRules = JSON.stringify(rules)

  // Read the input file
  const inputConfigContent = fs.readFileSync(inputPath, { encoding: 'utf8' })

  // Backups the file if needed
  if (backupPath) {
    console.log(`Saving a copy of the previous config file to: ${backupPath.toString()}`)
    fs.writeFileSync(backupPath, inputConfigContent)
  }

  // No need to validate the contents of the input file as
  // none of the following lines will make changes if the expected file doesn't have a next config
  // and there is no a redirects config section

  // By default, assumes the config file has no redirects config section set,
  // In which case it injects the 'redirects config' section at the beginning of the nextConfig section
  let newConfigContent = inputConfigContent.replace(
    'const nextConfig = {',
    `const nextConfig = { 
    async redirects() {
    return ${redirectRules}
  },`,
  )

  // Check if the 'redirects config' section has been set on the input config file
  const redirectsConfigMatch = inputConfigContent.match(redirectsConfigRegex)
  if (redirectsConfigMatch) {
    // If there is a match:
    // The full redirects config section matched, including the redirects list is returned on the first element, e.g: ${redirectsConfigMatch[0]}
    // The list of redirects inside the brackets [] is stored in the second element: ${redirectsConfigMatch[1]}
    // console.log(`full match: ${redirectsConfigMatch[0]}`)
    // console.log(`redirects: ${redirectsConfigMatch[1]}`)

    if (redirectsConfigMatch[1].trim() !== '') {
      // If config exists and there are redirects already defined within the section.
      // Appends the CMS defined redirect rules at the top of the existing rules
      // In this case the brackets are removed from CMS rules as the config already exists and the rules are already set
      console.log('Config section and redirects set, CMS redirect rules being appended.')
      const newRedirectsConfig = redirectsConfigMatch[0].replace(
        redirectsConfigMatch[1],
        `${redirectRules.replace('[', '').replace(']', '')}, ${redirectsConfigMatch[1]}`,
      )
      newConfigContent = inputConfigContent.replace(redirectsConfigMatch[0], newRedirectsConfig)
    } else {
      // Replace the 'redirects config' section
      // If config exists and there are no redirect rules already defined within the section.
      console.log('Config section set without redirects, existing section being replaced with CMS redirect rules.')
      newConfigContent = inputConfigContent.replace(
        redirectsConfigMatch[0],
        `async redirects() {
        return ${redirectRules}
      },`,
      )
    }
  }
  // Update/create the config file to the specified output file
  console.log(`Updating config file with redirects to file: ${outputPath.toString()}`)
  fs.writeFileSync(outputPath, newConfigContent)
}
