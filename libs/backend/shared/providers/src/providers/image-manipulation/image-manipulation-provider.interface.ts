import { ImageName } from '@backend/shared/value-objects'

export type ResizeInput = {
  filename: ImageName
  width?: number
  height?: number
}

export type RotateInput = {
  filename: ImageName
  rotation: number
}

export interface ImageManipulationProviderInterface {
  resize(input: ResizeInput): Promise<void>
  rotate(input: RotateInput): Promise<void>
  convertToJpeg(filename: ImageName): Promise<ImageName>
}
