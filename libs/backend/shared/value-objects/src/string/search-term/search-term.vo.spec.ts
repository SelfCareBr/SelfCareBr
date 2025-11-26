import { SearchTerm } from '.'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'

const VALID_SEARCH_TERM = 'Termo de Pesquisa'
const INVALID_SEARCH_TERM = ''

describe('Value Object - SearchTerm', () => {
  test('Deve aceitar um searchTerm válido', () => {
    const searchTermOrError = SearchTerm.create(VALID_SEARCH_TERM)
    expect(searchTermOrError.isRight()).toBeTruthy()
    expect(searchTermOrError.value).toBeInstanceOf(SearchTerm)
  })

  test('Não deve aceitar um searchTerm inválido', () => {
    const searchTermOrError = SearchTerm.create(INVALID_SEARCH_TERM)
    expect(searchTermOrError.isLeft()).toBeTruthy()
    expect(searchTermOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um searchTerm que não seja uma string', () => {
    const searchTermOrError = SearchTerm.create(123321 as any)

    expect(searchTermOrError.isLeft()).toBeTruthy()
    expect(searchTermOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const searchTermOrError = SearchTerm.create(VALID_SEARCH_TERM)
    expect(searchTermOrError.isRight()).toBeTruthy()
    expect(searchTermOrError.value).toBeInstanceOf(SearchTerm)

    const searchTerm = searchTermOrError.value as SearchTerm

    expect(searchTerm.toString()).toEqual(VALID_SEARCH_TERM)
  })
})
