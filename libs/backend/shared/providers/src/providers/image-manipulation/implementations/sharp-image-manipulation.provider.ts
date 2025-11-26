import { appConfig } from '@backend/shared/config'
import { ImageName } from '@backend/shared/value-objects'
import * as fs from 'fs'
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore-next-line
import convert from 'heic-convert'
import { resolve } from 'path'
import sharp from 'sharp'

import {
  ImageManipulationProviderInterface,
  ResizeInput,
  RotateInput,
} from '../image-manipulation-provider.interface'

export class SharpImageManipulationProvider implements ImageManipulationProviderInterface {
  IOS_IMAGE_FORMATS = ['heic', 'heif', 'HEIC', 'HEIF']

  async resize({ filename, width, height }: ResizeInput): Promise<void> {
    const originalFilepath = resolve(appConfig.storage.folders.tmpFolder, filename.value)

    const tmpFilepath = resolve(appConfig.storage.folders.tmpFolder, `tmp-${filename.value}`)

    const imageToResize = sharp(originalFilepath).resize(width, height)

    await imageToResize.toFile(tmpFilepath)

    await fs.promises.unlink(originalFilepath)
    await fs.promises.rename(tmpFilepath, originalFilepath)
  }

  async rotate({ filename, rotation }: RotateInput) {
    const originalFilepath = resolve(appConfig.storage.folders.tmpFolder, filename.value)

    const tmpFilepath = resolve(appConfig.storage.folders.tmpFolder, `tmp-${filename.value}`)

    const imageToRotate = sharp(originalFilepath).rotate(rotation)

    await imageToRotate.toFile(tmpFilepath)

    await fs.promises.unlink(originalFilepath)
    await fs.promises.rename(tmpFilepath, originalFilepath)
  }

  async convertToJpeg(filename: ImageName): Promise<ImageName> {
    if (this.IOS_IMAGE_FORMATS.some((extension) => filename.value.endsWith(extension))) {
      return this.convertToJpegFromHeic(filename)
    }

    const filenameWithoutExtension = this.removeFilenameExtension(filename)
    const convertedFilename = ImageName.create(`${filenameWithoutExtension}.jpeg`)
      .value as ImageName

    const originalFilepath = resolve(appConfig.storage.folders.tmpFolder, filename.value)

    const tmpFilepath = resolve(
      appConfig.storage.folders.tmpFolder,
      `tmp-${convertedFilename.value}`
    )

    const outputFilepath = resolve(appConfig.storage.folders.tmpFolder, convertedFilename.value)

    const image = sharp(originalFilepath)
    const jpgImage = image.jpeg({ mozjpeg: true })
    await jpgImage.toFile(tmpFilepath)

    await fs.promises.unlink(originalFilepath)
    await fs.promises.rename(tmpFilepath, outputFilepath)

    return convertedFilename
  }

  private removeFilenameExtension(filename: ImageName): string {
    if (filename.value.split('.').length > 0) {
      return filename.value.split('.').slice(0, -1).join('.')
    }
    return filename.value
  }

  private async convertToJpegFromHeic(filename: ImageName): Promise<ImageName> {
    const filenameWithoutExtension = this.removeFilenameExtension(filename)
    const convertedFilename = ImageName.create(`${filenameWithoutExtension}.jpeg`)
      .value as ImageName

    const originalFilepath = resolve(appConfig.storage.folders.tmpFolder, filename.value)

    const tmpFilepath = resolve(
      appConfig.storage.folders.tmpFolder,
      `tmp-${convertedFilename.value}`
    )

    const outputFilepath = resolve(appConfig.storage.folders.tmpFolder, convertedFilename.value)

    const inputBuffer = await fs.promises.readFile(originalFilepath)

    const outputBuffer = await convert({
      buffer: inputBuffer,
      format: 'JPEG',
      quality: 1,
    })

    await fs.promises.writeFile(tmpFilepath, outputBuffer)

    await fs.promises.unlink(originalFilepath)
    await fs.promises.rename(tmpFilepath, outputFilepath)

    return convertedFilename
  }
}
