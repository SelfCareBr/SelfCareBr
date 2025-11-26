import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { DocumentName } from './document-name.vo'

const VALID_DOCUMENT_NAME = 'document.pdf'
const INVALID_DOCUMENT_NAME = 'invalid/name'

describe('Value object - DocumentName', () => {
  test('Deve aceitar um documentName válido', () => {
    const documentNameOrError = DocumentName.create(VALID_DOCUMENT_NAME)

    expect(documentNameOrError.isRight()).toBeTruthy()
    expect(documentNameOrError.value).toBeInstanceOf(DocumentName)

    const documentName = documentNameOrError.value as DocumentName
    expect(documentName.value).toEqual(VALID_DOCUMENT_NAME)
  })

  test('Não deve aceitar documentName inválida', () => {
    const documentNameOrError = DocumentName.create(INVALID_DOCUMENT_NAME)

    expect(documentNameOrError.isLeft()).toBeTruthy()
    expect(documentNameOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar uma documentName que não seja uma string', () => {
    const documentNameOrError = DocumentName.create(1231231231231 as any)

    expect(documentNameOrError.isLeft()).toBeTruthy()
    expect(documentNameOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const documentNameOrError = DocumentName.create(VALID_DOCUMENT_NAME)

    expect(documentNameOrError.isRight()).toBeTruthy()
    expect(documentNameOrError.value).toBeInstanceOf(DocumentName)

    const documentName = documentNameOrError.value as DocumentName

    expect(documentName.toString()).toEqual(VALID_DOCUMENT_NAME)
  })
})
