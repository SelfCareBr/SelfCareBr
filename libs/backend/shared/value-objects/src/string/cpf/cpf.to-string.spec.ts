import { cpfToString } from './cpf.to-string'

describe('CpfToString', () => {
  test('Deve transformar em string no formato de CPF com valores válidos', () => {
    const cpfString = cpfToString('01971752606')
    expect(cpfString).toEqual('019.717.526-06')
  })
})
