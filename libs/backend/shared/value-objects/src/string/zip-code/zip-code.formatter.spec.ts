import { zipCodeFormatter } from './zip-code.formatter'

describe('AddressZipCode formatter', () => {
  test('deve formatar um CEP sem formatação', () => {
    const formattedZipCode = zipCodeFormatter('12345678')
    expect(formattedZipCode).toEqual('12345-678')
  })

  test('deve formatar um CEP já formatado', () => {
    const formattedZipCode = zipCodeFormatter('12345-678')
    expect(formattedZipCode).toEqual('12345-678')
  })

  test('deve formatar um CEP com pontos', () => {
    const formattedZipCode = zipCodeFormatter('12345.678')
    expect(formattedZipCode).toEqual('12345-678')
  })

  test('deve formatar um CEP com espaços', () => {
    const formattedZipCode = zipCodeFormatter('12345 678')
    expect(formattedZipCode).toEqual('12345-678')
  })

  test('deve formatar um CEP com múltiplos caracteres especiais', () => {
    const formattedZipCode = zipCodeFormatter('12.345-678')
    expect(formattedZipCode).toEqual('12345-678')
  })

  test('deve lidar com string vazia', () => {
    const formattedZipCode = zipCodeFormatter('')
    expect(formattedZipCode).toEqual('')
  })

  test('deve lidar com string com apenas caracteres não numéricos', () => {
    const formattedZipCode = zipCodeFormatter('abc-def')
    expect(formattedZipCode).toEqual('')
  })

  test('deve lidar com string com menos de 8 dígitos', () => {
    const formattedZipCode = zipCodeFormatter('1234567')
    expect(formattedZipCode).toEqual('1234567')
  })

  test('deve lidar com string com mais de 8 dígitos', () => {
    const formattedZipCode = zipCodeFormatter('123456789')
    expect(formattedZipCode).toEqual('123456789')
  })
})
