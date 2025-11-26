import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { Description } from './description.vo'

const VALID_DESCRIPTION =
  'Esta é uma descrição válida com mais de dez caracteres para testar o ValueObject'
const INVALID_DESCRIPTION = 'Curta'

describe('Value object - Description', () => {
  test('Deve aceitar uma descrição válida', () => {
    const descriptionOrError = Description.create(VALID_DESCRIPTION)

    expect(descriptionOrError.isRight()).toBeTruthy()
    expect(descriptionOrError.value).toBeInstanceOf(Description)

    const description = descriptionOrError.value as Description
    expect(description.value).toEqual(VALID_DESCRIPTION)
  })

  test('Não deve aceitar uma descrição muito curta', () => {
    const descriptionOrError = Description.create(INVALID_DESCRIPTION)

    expect(descriptionOrError.isLeft()).toBeTruthy()
    expect(descriptionOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve aceitar uma descrição muito longa', () => {
    const longDescription = 'a'.repeat(1001)
    const descriptionOrError = Description.create(longDescription)

    expect(descriptionOrError.isLeft()).toBeTruthy()
    expect(descriptionOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve aceitar uma descrição vazia ou apenas espaços', () => {
    const emptyDescription = '   '
    const descriptionOrError = Description.create(emptyDescription)

    expect(descriptionOrError.isLeft()).toBeTruthy()
    expect(descriptionOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar uma descrição que não seja uma string', () => {
    const descriptionOrError = Description.create(12345 as any)

    expect(descriptionOrError.isLeft()).toBeTruthy()
    expect(descriptionOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar para string corretamente', () => {
    const descriptionOrError = Description.create(VALID_DESCRIPTION)

    expect(descriptionOrError.isRight()).toBeTruthy()
    expect(descriptionOrError.value).toBeInstanceOf(Description)

    const description = descriptionOrError.value as Description
    expect(description.toString()).toEqual(VALID_DESCRIPTION)
  })

  test('Deve aceitar uma descrição com exatamente 10 caracteres', () => {
    const minLengthDescription = '1234567890'
    const descriptionOrError = Description.create(minLengthDescription)

    expect(descriptionOrError.isRight()).toBeTruthy()
    expect(descriptionOrError.value).toBeInstanceOf(Description)
  })

  test('Deve aceitar uma descrição com exatamente 1000 caracteres', () => {
    const maxLengthDescription = 'a'.repeat(1000)
    const descriptionOrError = Description.create(maxLengthDescription)

    expect(descriptionOrError.isRight()).toBeTruthy()
    expect(descriptionOrError.value).toBeInstanceOf(Description)
  })
})
