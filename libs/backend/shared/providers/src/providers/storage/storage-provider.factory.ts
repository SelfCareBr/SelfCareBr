import { appConfig, appConfigTypes } from '@backend/shared/config'

import {
  FakeStorageProvider,
  LocalStorageProvider,
  S3StorageProvider,
  StorageProviderInterface,
} from '.'

export function makeStorageProvider(): StorageProviderInterface {
  if (appConfig.node.env === appConfigTypes.node.TEST) {
    return new FakeStorageProvider()
  } else {
    if (appConfig.storage.driver === appConfigTypes.storage.LOCAL) {
      return new LocalStorageProvider()
    } else if (appConfig.storage.driver === appConfigTypes.storage.S3) {
      return new S3StorageProvider()
    } else if (appConfig.storage.driver === appConfigTypes.storage.FAKE) {
      return new FakeStorageProvider()
    }
  }

  // eslint-disable-next-line no-console
  console.log('Erro ao montar StorageProvider')
  process.exit()
}
