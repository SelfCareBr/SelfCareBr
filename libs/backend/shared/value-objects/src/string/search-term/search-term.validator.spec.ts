import { isSearchTermValid } from './search-term.validator'

const validSearchTerm = 'Termo de Pesquisa'

describe('SearchTerm Validator', () => {
  test('Deve aceitar SearchTerm válido', () => {
    expect(isSearchTermValid(validSearchTerm)).toBeTruthy()
  })

  test('Não deve aceitar SearchTerm maior que o tamanho máximo de caracteres', () => {
    expect(
      isSearchTermValid('Termo de Pesquisa Extremamente Extenso Com Mais de Cinquenta Caracteres')
    ).toBeFalsy()
  })

  test('Não deve aceitar SearchTerm menor que o tamanho mínimo de caracteres', () => {
    expect(isSearchTermValid('')).toBeFalsy()
  })
})
