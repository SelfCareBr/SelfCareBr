import { pluralizeString } from './pluralize-string'

describe(pluralizeString.name, () => {
  test('deve retornar word no singular', () => {
    const result = pluralizeString(1, 'word', 'words')

    expect(result).toEqual('word')
  })

  test('deve retornar words', () => {
    const result = pluralizeString(3, 'word', 'words')

    expect(result).toEqual('words')
  })
})
