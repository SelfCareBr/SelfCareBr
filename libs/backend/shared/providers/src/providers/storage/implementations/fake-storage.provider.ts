import { cleanTmpHelper } from '@backend/shared/helpers'
import { DocumentName, FilePath, ImageName } from '@backend/shared/value-objects'

import { StorageProviderInterface } from '../storage-provider.interface'
export class FakeStorageProvider implements StorageProviderInterface {
  async save(
    filename: ImageName | DocumentName,
    _destinationPath: FilePath
  ): Promise<ImageName | DocumentName> {
    cleanTmpHelper()
    return filename
  }

  async delete(_filename: ImageName | DocumentName, _destinationPath: FilePath): Promise<void> {
    // Método não implementado de forma intencional
  }

  async read(filename: ImageName | DocumentName, destinationPath: FilePath): Promise<string> {
    return `${destinationPath.value}/${filename.value}/signed-url`
  }
}
