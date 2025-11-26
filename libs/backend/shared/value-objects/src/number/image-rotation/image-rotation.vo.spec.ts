import { ImageRotation } from '.'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'

const VALID_DIRECTION_DEGREES = 5.0
const INVALID_DIRECTION_DEGREES = 361

describe('Value Object - ImageRotation', () => {
  test('Deve aceitar um ImageRotation válido', () => {
    const imageRotationOrError = ImageRotation.create(VALID_DIRECTION_DEGREES)

    expect(imageRotationOrError.isRight()).toBeTruthy()
    expect(imageRotationOrError.value).toBeInstanceOf(ImageRotation)

    const imageRotation = imageRotationOrError.value as ImageRotation
    expect(imageRotation.value).toEqual(5.0)
  })

  test('Não deve aceitar um ImageRotation inválido', () => {
    const imageRotationOrError = ImageRotation.create(INVALID_DIRECTION_DEGREES as any)

    expect(imageRotationOrError.isLeft()).toBeTruthy()
    expect(imageRotationOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um ImageRotation que não seja um number', () => {
    const imageRotationOrError = ImageRotation.create('12' as any)

    expect(imageRotationOrError.isLeft()).toBeTruthy()
    expect(imageRotationOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const imageRotationOrError = ImageRotation.create(VALID_DIRECTION_DEGREES)

    expect(imageRotationOrError.isRight()).toBeTruthy()
    expect(imageRotationOrError.value).toBeInstanceOf(ImageRotation)

    const imageRotation = imageRotationOrError.value as ImageRotation

    expect(imageRotation.toString()).toEqual(VALID_DIRECTION_DEGREES.toString())
  })
})
