import { personNameFormatter } from './person-name.formatter'

describe('PersonName formatter', () => {
  test('Deve remover o espaço no primeiro e último carácter se houver', () => {
    const formattedName = personNameFormatter(' John Doe ')
    expect(formattedName).toEqual('John Doe')
  })

  test('Deve remover os espaços extras entre os nomes', () => {
    const formattedName = personNameFormatter('John   Doe    Da Silva')
    expect(formattedName).toEqual('John Doe Da Silva')
  })

  test('Deve maiusculizar a primeira letra de cada palavra', () => {
    const formattedName = personNameFormatter('john da silva')
    expect(formattedName).toEqual('John Da Silva')
  })
})
