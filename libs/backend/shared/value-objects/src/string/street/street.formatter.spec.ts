import { streetFormatter } from './street.formatter'

describe('AddressStreet formatter', () => {
  test('deve remover espaços em branco nas extremidades', () => {
    const formattedStreet = streetFormatter('  Rua das Flores  ')
    expect(formattedStreet).toEqual('Rua das Flores')
  })

  test('deve remover espaços em branco apenas no início', () => {
    const formattedStreet = streetFormatter('  Rua das Flores')
    expect(formattedStreet).toEqual('Rua das Flores')
  })

  test('deve remover espaços em branco apenas no final', () => {
    const formattedStreet = streetFormatter('Rua das Flores  ')
    expect(formattedStreet).toEqual('Rua das Flores')
  })

  test('deve manter espaços entre palavras', () => {
    const formattedStreet = streetFormatter('  Rua das Flores e Margaridas  ')
    expect(formattedStreet).toEqual('Rua das Flores e Margaridas')
  })

  test('deve manter a rua sem alterações quando não há espaços extras', () => {
    const formattedStreet = streetFormatter('Rua das Flores')
    expect(formattedStreet).toEqual('Rua das Flores')
  })

  test('deve lidar com string vazia', () => {
    const formattedStreet = streetFormatter('')
    expect(formattedStreet).toEqual('')
  })

  test('deve lidar com string com apenas espaços', () => {
    const formattedStreet = streetFormatter('   ')
    expect(formattedStreet).toEqual('')
  })
})
