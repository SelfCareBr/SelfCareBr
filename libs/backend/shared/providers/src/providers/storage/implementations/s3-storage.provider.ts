import {
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
  HeadObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import { appConfig } from '@backend/shared/config'
import { FilePath, ImageName } from '@backend/shared/value-objects'
import fs from 'fs'
import { resolve } from 'path'

import { StorageProviderInterface } from '../storage-provider.interface'

const READ_SIGNED_URL_EXPIRES_IN_SECONDS = 12 * 60 * 60

class S3StorageProvider implements StorageProviderInterface {
  private client
  private bucketName: string

  constructor() {
    const credentials = {
      accessKeyId: appConfig.storage.s3.accessKey,
      secretAccessKey: appConfig.storage.s3.secretKey,
    }

    this.client = new S3Client({
      region: 'sa-east-1',
      credentials,
    })
    this.bucketName = appConfig.storage.s3.bucket.name
  }

  async save(filename: ImageName, destinationPath: FilePath): Promise<ImageName> {
    const localFilePath = resolve(appConfig.storage.folders.tmpFolder, filename.value)
    const fileContent = fs.readFileSync(localFilePath)

    const extension = getFileExtension(filename.value)

    let contentType
    if (extension === 'pdf') {
      contentType = 'application/pdf'
    } else {
      contentType = 'image/jpeg'
    }

    const putCommand = new PutObjectCommand({
      Bucket: this.bucketName,
      Key: `${destinationPath.value}/${filename.value}`,
      Body: fileContent,
      ContentType: contentType,
    })

    try {
      await this.client.send(putCommand)
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error(err)
    }

    return filename
  }

  async delete(filename: ImageName, destinationPath: FilePath): Promise<void> {
    const deleteCommand = new DeleteObjectCommand({
      Bucket: this.bucketName,
      Key: `${destinationPath.value}/${filename.value}`,
    })

    try {
      await this.client.send(deleteCommand)
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error(err)
    }
  }

  async read(filename: ImageName, destinationPath: FilePath): Promise<string> {
    const getCommand = new GetObjectCommand({
      Bucket: this.bucketName,
      Key: `${destinationPath.value}/${filename.value}`,
    })

    const signedUrl = getSignedUrl(this.client, getCommand, {
      expiresIn: READ_SIGNED_URL_EXPIRES_IN_SECONDS,
    })

    return signedUrl
  }

  async checkStatus() {
    const filename = `health-check-${Date.now()}.txt`

    try {
      const putCommand = new PutObjectCommand({
        Bucket: this.bucketName,
        Key: filename,
        Body: 'Health check',
      })
      await this.client.send(putCommand)

      const headCommand = new HeadObjectCommand({
        Bucket: this.bucketName,
        Key: filename,
      })

      await this.client.send(headCommand)

      const deleteCommand = new DeleteObjectCommand({
        Bucket: this.bucketName,
        Key: filename,
      })

      await this.client.send(deleteCommand)

      return true
    } catch {
      return false
    }
  }
}

export { S3StorageProvider }

function getFileExtension(filename: string) {
  const extension = (filename.split('.').pop() as any).toLowerCase()

  switch (extension) {
    case 'jpeg':
      return 'jpeg'
    case 'jpg':
      return 'jpg'
    case 'png':
      return 'png'
    case 'pdf':
      return 'pdf'
    case 'heic':
      return 'heic'
    default:
      return extension
  }
}
