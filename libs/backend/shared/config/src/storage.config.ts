/* eslint-disable no-console */
import { resolve } from 'path'

import { NodeEnvTypes } from './node.config'

export enum StorageTypes {
  FAKE = 'FAKE',
  LOCAL = 'LOCAL',
  S3 = 'S3',
}

const isJest = Boolean(process.env.JEST_WORKER_ID)

if (process.env.NODE_ENV !== NodeEnvTypes.TEST && !isJest) {
  if (!process.env.STORAGE_DRIVER) {
    console.error('STORAGE_DRIVER must be defined in .env')
  } else if (!Object.values(StorageTypes)?.includes(process.env.STORAGE_DRIVER as StorageTypes)) {
    console.error("STORAGE_DRIVER isn't valid")
  }
  if (!process.env.STORAGE_HOST) {
    console.error('STORAGE_HOST must be defined in .env')
  }
  if (!process.env.STORAGE_URL_PREFIX) {
    console.error('STORAGE_URL_PREFIX must be defined in .env')
  }
  if (process.env.STORAGE_DRIVER === StorageTypes.S3 && !process.env.S3_BUCKET_NAME) {
    console.error('S3_BUCKET_NAME must be defined in .env')
  }
  if (process.env.STORAGE_DRIVER === StorageTypes.S3 && !process.env.S3_ACCESS_KEY) {
    console.error('S3_ACCESS_KEY must be defined in .env')
  }
  if (process.env.STORAGE_DRIVER === StorageTypes.S3 && !process.env.S3_SECRET_KEY) {
    console.error('S3_SECRET_KEY must be defined in .env')
  }
  if (!process.env.STORAGE_AVATAR_WIDTH) {
    console.error('STORAGE_AVATAR_WIDTH must be defined in .env')
  }
  if (!process.env.STORAGE_AVATAR_HEIGHT) {
    console.error('STORAGE_AVATAR_HEIGHT must be defined in .env')
  }
}

export const storageConfig = {
  driver: process.env.STORAGE_DRIVER ?? StorageTypes.FAKE,
  urlPrefix: process.env.STORAGE_URL_PREFIX ?? '',
  folders: {
    tmpFolder:
      process.env.NODE_ENV !== NodeEnvTypes.TEST
        ? resolve(__dirname, 'tmp')
        : resolve(__dirname, '..', '..', '..', '..', '..', 'apps', 'api-core', 'tmp'),
    users: {
      avatar: 'users/avatar',
    },
    psychologists: {
      avatar: 'psychologists/avatar',
    },
  },
  s3: {
    bucket: {
      name: process.env.S3_BUCKET_NAME ?? '',
    },
    accessKey: process.env.S3_ACCESS_KEY ?? '',
    secretKey: process.env.S3_SECRET_KEY ?? '',
  },
  avatar: {
    width: Number(process.env.STORAGE_AVATAR_WIDTH ?? 360),
    height: Number(process.env.STORAGE_AVATAR_HEIGHT ?? 360),
  },
}
