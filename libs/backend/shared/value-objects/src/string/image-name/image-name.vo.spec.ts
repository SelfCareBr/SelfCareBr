import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { ImageName } from './image-name.vo'

const VALID_IMAGE_NAME = 'image.png'
const INVALID_IMAGE_NAME = 'invalid/name'

describe('Value object - ImageName', () => {
  test('Deve aceitar um imageName válido', () => {
    const imageNameOrError = ImageName.create(VALID_IMAGE_NAME)

    expect(imageNameOrError.isRight()).toBeTruthy()
    expect(imageNameOrError.value).toBeInstanceOf(ImageName)

    const imageName = imageNameOrError.value as ImageName
    expect(imageName.value).toEqual(VALID_IMAGE_NAME)
  })

  test('Não deve aceitar imageName inválida', () => {
    const imageNameOrError = ImageName.create(INVALID_IMAGE_NAME)

    expect(imageNameOrError.isLeft()).toBeTruthy()
    expect(imageNameOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar uma imageName que não seja uma string', () => {
    const imageNameOrError = ImageName.create(1231231231231 as any)

    expect(imageNameOrError.isLeft()).toBeTruthy()
    expect(imageNameOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const imageNameOrError = ImageName.create(VALID_IMAGE_NAME)

    expect(imageNameOrError.isRight()).toBeTruthy()
    expect(imageNameOrError.value).toBeInstanceOf(ImageName)

    const imageName = imageNameOrError.value as ImageName

    expect(imageName.toString()).toEqual(VALID_IMAGE_NAME)
  })
})
