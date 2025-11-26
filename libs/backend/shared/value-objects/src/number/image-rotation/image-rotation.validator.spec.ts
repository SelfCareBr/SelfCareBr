import { isImageRotationValid } from './image-rotation.validator'

const validImageRotation = [0, 30.5, 60, 90, 180.1, 360, 100.7]
const invalidImageRotation = [-1.5, 360.1, -90]

describe('ImageRotation Validator', () => {
  test.each(validImageRotation)('Deve validar um grau de direção válido', function (imageRotation) {
    expect(isImageRotationValid(imageRotation)).toBeTruthy()
  })

  test.each(invalidImageRotation)(
    'Deve validar um grau de direção inválida',
    function (imageRotation) {
      expect(isImageRotationValid(imageRotation as any)).toBeFalsy()
    }
  )
})
