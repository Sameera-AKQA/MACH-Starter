import { readFileSync } from 'fs'

import { AssetExternalIds, LanguageCodenames } from '../constants/constants'
import { apiClient } from './api-client'

const migration = async (): Promise<void> => {
  try {
    const assetConfigs = [
      {
        filePath: 'assets/sample-image.jpeg',
        contentType: 'image/jpeg',
        filename: 'sample-image.jpeg',
        title: 'Sample Image',
        externalId: AssetExternalIds.sampleImage,
        description: 'This is a sample image for testing',
      },
      // remove this asset and use the png asset for free plan projects as svg assets upload are not supported
      {
        filePath: 'assets/sample-logo.svg',
        contentType: 'image/svg+xml',
        filename: 'sample-logo.svg',
        title: 'Sample Logo',
        externalId: AssetExternalIds.sampleLogoSvg,
        description: 'This is a sample logo image for testing',
      },
      // {
      //   filePath: 'assets/sample-logo.png',
      //   contentType: 'image/png',
      //   filename: 'sample-logo.png',
      //   title: 'Sample Logo',
      //   externalId: AssetExternalIds.sampleLogo,
      //   description: 'This is a sample logo image for testing',
      // },
    ]

    console.log('Uploading binary files...')
    const uploadPromises = assetConfigs.map((config) => {
      const fileData = readFileSync(config.filePath)
      return apiClient
        .uploadBinaryFile()
        .withData({
          binaryData: fileData,
          contentLength: fileData.byteLength,
          contentType: config.contentType,
          filename: config.filename,
        })
        .toPromise()
    })

    const uploadResponses = await Promise.all(uploadPromises)

    console.log('Creating sample assets...')
    const assetPromises = assetConfigs.map((config, index) =>
      apiClient
        .addAsset()
        .withData(() => ({
          file_reference: {
            id: uploadResponses[index].data.id,
            type: 'internal',
          },
          title: config.title,
          external_id: config.externalId,
          descriptions: [
            {
              language: {
                codename: LanguageCodenames.english,
              },
              description: config.description,
            },
          ],
          collection: {
            reference: {
              codename: 'default',
            },
          },
        }))
        .toPromise(),
    )

    await Promise.all(assetPromises)

    console.log('Assets created successfully!')
  } catch (error) {
    console.error('Error creating assets:', JSON.stringify(error))
  }
}

export default migration
