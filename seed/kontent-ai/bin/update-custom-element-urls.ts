import { ManagementClient } from '@kontent-ai/management-sdk'

interface UpdateCustomElementUrlsOptions {
  pluginBaseUrl: string
  environmentId: string
  apiKey: string
  vercelProtectionBypass?: string
}

interface CustomElementInfo {
  contentTypeId: string
  contentTypeName: string
  elementCodename: string
  elementName: string | undefined
  newUrl: string
}

/**
 * Creates a custom element URL with Vercel protection bypass parameters
 * @param pluginBaseUrl - The base URL of the Kontent.ai plugin
 * @param endpoint - The custom element endpoint (e.g., 'unique-title', 'unique-url', 'location')
 * @param vercelProtectionBypass - Optional Vercel protection bypass token
 * @returns The complete URL with query parameters
 */
const createCustomElementUrl = (pluginBaseUrl: string, endpoint: string, vercelProtectionBypass?: string): string => {
  const baseUrl = `${pluginBaseUrl}/${endpoint}`

  if (vercelProtectionBypass && vercelProtectionBypass.trim()) {
    const queryParams = `?x-vercel-protection-bypass=${vercelProtectionBypass}&x-vercel-set-bypass-cookie=samesitenone`
    return `${baseUrl}${queryParams}`
  }

  return baseUrl
}

/**
 * Extracts the endpoint from a custom element URL
 * @param url - The custom element URL
 * @returns The endpoint name or null if not found
 */
const extractEndpointFromUrl = (url: string): string | null => {
  try {
    const urlObj = new URL(url)
    const pathParts = urlObj.pathname.split('/').filter((part) => part.length > 0)

    // Get the last part of the path as the endpoint
    const endpoint = pathParts[pathParts.length - 1]

    // Remove query parameters from endpoint
    return endpoint ? endpoint.split('?')[0] : null
  } catch (error) {
    console.warn(`Failed to parse URL: ${url}`, error)
    return null
  }
}

/**
 * Updates custom element URLs in all content types
 * @param options - Configuration options for the update
 */
const updateCustomElementUrls = async (options: UpdateCustomElementUrlsOptions): Promise<void> => {
  const { pluginBaseUrl, environmentId, apiKey, vercelProtectionBypass } = options

  console.log('Starting custom element URL update process...')

  // Initialize the Kontent.ai Management API client
  const apiClient = new ManagementClient({
    environmentId,
    apiKey,
  })

  try {
    const contentTypesResponse = await apiClient.listContentTypes().toPromise()
    const contentTypes = contentTypesResponse.data.items
    const customElementsToUpdate: CustomElementInfo[] = []

    for (const contentType of contentTypes) {
      if (!contentType.elements) continue

      for (const element of contentType.elements) {
        // Check if this is a custom element with a source_url and codename
        if (element.type === 'custom' && element.source_url && element.id && element.codename) {
          const endpoint = extractEndpointFromUrl(element.source_url)

          if (endpoint) {
            const newUrl = createCustomElementUrl(pluginBaseUrl, endpoint, vercelProtectionBypass)

            customElementsToUpdate.push({
              contentTypeId: contentType.id,
              contentTypeName: contentType.name,
              elementCodename: element.codename,
              elementName: element.name,
              newUrl: newUrl,
            })
          }
        }
      }
    }

    if (customElementsToUpdate.length === 0) {
      console.log('No custom elements found to update.')
      return
    }

    console.log('Custom elements to be updated:')
    customElementsToUpdate.forEach((element, index) => {
      console.log(`${index + 1}. ${element.contentTypeName} > ${element.elementName || 'Unknown'}`)
    })

    let successCount = 0
    let errorCount = 0

    for (const elementInfo of customElementsToUpdate) {
      try {
        await apiClient
          .modifyContentType()
          .byTypeId(elementInfo.contentTypeId)
          .withData([
            {
              op: 'replace',
              path: `/elements/codename:${elementInfo.elementCodename}/source_url`,
              value: elementInfo.newUrl,
            },
          ])
          .toPromise()

        successCount++
        await new Promise((resolve) => setTimeout(resolve, 100))
      } catch (error) {
        console.error(
          `Failed to update ${elementInfo.contentTypeName} > ${elementInfo.elementName || 'Unknown'}:`,
          error,
        )
        errorCount++
      }
    }

    console.log(`Updated: ${successCount}, Failed: ${errorCount}`)

    if (errorCount > 0) {
      process.exit(1)
    }
  } catch (error) {
    console.error('Fatal error during update process:', error)
    process.exit(1)
  }
}

/**
 * Main function to parse command line arguments and run the update
 */
const main = async (): Promise<void> => {
  const args = process.argv.slice(2)

  if (args.length < 3) {
    console.log(
      'Usage: npx ts-node update-custom-element-urls.ts <plugin-base-url> <environment-id> <api-key> [vercel-protection-bypass]',
    )
    console.log('')
    console.log('Arguments:')
    console.log('  plugin-base-url          The base URL of your Kontent.ai plugin (e.g., https://plugin.vercel.app)')
    console.log('  environment-id          Your Kontent.ai environment ID')
    console.log('  api-key                 Your Kontent.ai Management API key')
    console.log('  vercel-protection-bypass Optional Vercel protection bypass token')
    process.exit(1)
  }

  const [pluginBaseUrl, environmentId, apiKey, vercelProtectionBypass] = args

  if (!pluginBaseUrl.startsWith('https')) {
    console.error('Plugin base URL must start with https://')
    process.exit(1)
  }

  if (!environmentId) {
    console.error('Environment ID is required')
    process.exit(1)
  }

  if (!apiKey) {
    console.error('API key is required')
    process.exit(1)
  }

  await updateCustomElementUrls({
    pluginBaseUrl,
    environmentId,
    apiKey,
    vercelProtectionBypass,
  })
}

// Run the script if called directly
if (process.argv[1] && process.argv[1].endsWith('update-custom-element-urls.ts')) {
  main().catch((error) => {
    console.error('Unhandled error:', error)
    process.exit(1)
  })
}

export { updateCustomElementUrls, createCustomElementUrl }
