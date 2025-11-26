import { cnpjFormatter } from './cnpj.formatter'

describe('Cnpj formatter', () => {
  test('Deve remover espaços extras e caracteres especiais', () => {
    const formattedCnpj = cnpjFormatter('46.848.964/0001-95')
    expect(formattedCnpj).toEqual('46848964000195')
  })
})
