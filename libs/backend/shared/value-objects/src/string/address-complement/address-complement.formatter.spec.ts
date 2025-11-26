import { addressComplementFormatter } from './address-complement.formatter'

describe('AddressComplement formatter', () => {
  test('deve remover espaços em branco nas extremidades', () => {
    const formattedComplement = addressComplementFormatter('  Apto 101  ')
    expect(formattedComplement).toEqual('Apto 101')
  })

  test('deve remover espaços em branco apenas no início', () => {
    const formattedComplement = addressComplementFormatter('  Apto 101')
    expect(formattedComplement).toEqual('Apto 101')
  })

  test('deve remover espaços em branco apenas no final', () => {
    const formattedComplement = addressComplementFormatter('Apto 101  ')
    expect(formattedComplement).toEqual('Apto 101')
  })

  test('deve manter espaços entre palavras', () => {
    const formattedComplement = addressComplementFormatter('  Sala 201, Bloco B  ')
    expect(formattedComplement).toEqual('Sala 201, Bloco B')
  })

  test('deve manter o complemento sem alterações quando não há espaços extras', () => {
    const formattedComplement = addressComplementFormatter('Apto 101')
    expect(formattedComplement).toEqual('Apto 101')
  })

  test('deve lidar com string vazia', () => {
    const formattedComplement = addressComplementFormatter('')
    expect(formattedComplement).toEqual('')
  })

  test('deve lidar com string com apenas espaços', () => {
    const formattedComplement = addressComplementFormatter('   ')
    expect(formattedComplement).toEqual('')
  })
})
