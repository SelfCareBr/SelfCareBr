import { appConfig } from '@backend/shared/config'
import { DocumentName, FilePath, ImageName } from '@backend/shared/value-objects'
import * as fs from 'fs'
import { resolve } from 'path'

import { StorageProviderInterface } from '../storage-provider.interface'

export class LocalStorageProvider implements StorageProviderInterface {
  async save(
    filename: ImageName | DocumentName,
    destinationPath: FilePath
  ): Promise<ImageName | DocumentName> {
    await fs.promises.rename(
      resolve(appConfig.storage.folders.tmpFolder, filename.value),
      resolve(`${appConfig.storage.folders.tmpFolder}/${destinationPath.value}`, filename.value)
    )

    return filename
  }

  async delete(filename: ImageName | DocumentName, destinationPath: FilePath): Promise<void> {
    const filePath = resolve(
      `${appConfig.storage.folders.tmpFolder}/${destinationPath.value}`,
      filename.value
    )

    try {
      await fs.promises.stat(filePath)
    } catch {
      return
    }

    await fs.promises.unlink(filePath)
  }

  async read(filename: ImageName | DocumentName, destinationPath: FilePath): Promise<string> {
    return `${appConfig.storage.urlPrefix}/${destinationPath.value}/${filename.value}`
  }
}
