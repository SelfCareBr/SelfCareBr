import { ImageName } from '@backend/shared/value-objects'

import {
  ImageManipulationProviderInterface,
  ResizeInput,
  RotateInput,
} from '../image-manipulation-provider.interface'

export class FakeImageManipulationProvider implements ImageManipulationProviderInterface {
  async resize(_input: ResizeInput): Promise<void> {
    // Método não implementado de forma intencional
  }

  async rotate(_input: RotateInput): Promise<void> {
    // Método não implementado de forma intencional
  }

  async convertToJpeg(filename: ImageName): Promise<ImageName> {
    const filenameWithoutExtension = this.removeFilenameExtension(filename)
    const convertedFilename = ImageName.create(`${filenameWithoutExtension}.jpeg`)
      .value as ImageName

    return convertedFilename
  }

  private removeFilenameExtension(filename: ImageName): string {
    if (filename.value.split('.').length > 0) {
      return filename.value.split('.').slice(0, -1).join('.')
    }
    return filename.value
  }
}
