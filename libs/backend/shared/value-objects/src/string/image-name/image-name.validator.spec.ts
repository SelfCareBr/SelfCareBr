import { isImageNameValid } from './image-name.validator'

const VALID_IMAGE_NAME = [
  'name.png',
  'name.jpg',
  '1mageName.jpeg',
  'imageName123',
  '@image-nam4.j2pg',
]

const INVALID_IMAGE_NAME = ['some/thing.png', 'some/thing']

describe('ImageName Validator', () => {
  test.each(VALID_IMAGE_NAME)('Deve aceitar um imageName válido', function (imageName) {
    expect(isImageNameValid(imageName)).toBeTruthy()
  })

  test.each(INVALID_IMAGE_NAME)('Não deve aceitar um imageName inválido', function (imageName) {
    expect(isImageNameValid(imageName)).toBeFalsy()
  })
})
