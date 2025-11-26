import { isDocumentNameValid } from './document-name.validator'

const VALID_DOCUMENT_NAME = [
  'name.pdf',
  'name.png',
  'name.jpg',
  '1mageName.jpeg',
  'documentName123',
  '@document-nam4.j2pg',
]

const INVALID_DOCUMENT_NAME = ['some/thing.png', 'some/thing']

describe('DocumentName Validator', () => {
  test.each(VALID_DOCUMENT_NAME)('Deve aceitar um documentName válido', function (documentName) {
    expect(isDocumentNameValid(documentName)).toBeTruthy()
  })

  test.each(INVALID_DOCUMENT_NAME)(
    'Não deve aceitar um documentName inválido',
    function (documentName) {
      expect(isDocumentNameValid(documentName)).toBeFalsy()
    }
  )
})
