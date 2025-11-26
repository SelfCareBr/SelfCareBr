import { addressNumberFormatter } from './address-number.formatter'

describe('AddressNumber formatter', () => {
  test('deve remover espaços em branco e converter para maiúsculas', () => {
    const formattedNumber = addressNumberFormatter(' 123a ')
    expect(formattedNumber).toEqual('123A')
  })

  test('deve remover espaços em branco apenas no início', () => {
    const formattedNumber = addressNumberFormatter(' 123A')
    expect(formattedNumber).toEqual('123A')
  })

  test('deve remover espaços em branco apenas no final', () => {
    const formattedNumber = addressNumberFormatter('123A ')
    expect(formattedNumber).toEqual('123A')
  })

  test('deve converter letras para maiúsculas', () => {
    const formattedNumber = addressNumberFormatter('123a')
    expect(formattedNumber).toEqual('123A')
  })

  test('deve manter números sem alterações', () => {
    const formattedNumber = addressNumberFormatter('123')
    expect(formattedNumber).toEqual('123')
  })

  test('deve manter caracteres especiais válidos', () => {
    const formattedNumber = addressNumberFormatter('123-a')
    expect(formattedNumber).toEqual('123-A')
  })

  test('deve lidar com string vazia', () => {
    const formattedNumber = addressNumberFormatter('')
    expect(formattedNumber).toEqual('')
  })

  test('deve lidar com string com apenas espaços', () => {
    const formattedNumber = addressNumberFormatter('   ')
    expect(formattedNumber).toEqual('')
  })

  test('deve manter o número sem alterações quando já está formatado', () => {
    const formattedNumber = addressNumberFormatter('123A')
    expect(formattedNumber).toEqual('123A')
  })
})
