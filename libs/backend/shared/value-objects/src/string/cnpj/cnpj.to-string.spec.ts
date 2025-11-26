import { cnpjToString } from './cnpj.to-string'

describe('CnpjToString', () => {
  test('Deve transformar em string no formato de CNPJ com valores válidos', () => {
    const cnpjString = cnpjToString('46848964000195')
    expect(cnpjString).toEqual('46.848.964/0001-95')
  })
})
