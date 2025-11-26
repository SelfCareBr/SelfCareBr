import { DocumentName, FilePath, ImageName } from '@backend/shared/value-objects'

export interface StorageProviderInterface {
  save(
    filename: ImageName | DocumentName,
    destinationPath: FilePath
  ): Promise<ImageName | DocumentName>
  delete(filename: ImageName | DocumentName, destinationPath: FilePath): Promise<void>
  read(filename: ImageName | DocumentName, destinationPath: FilePath): Promise<string>
}
