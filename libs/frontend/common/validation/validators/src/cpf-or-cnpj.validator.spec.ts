import { CpfOrCnpjValidator } from './cpf-or-cnpj.validator'

describe(CpfOrCnpjValidator.name, () => {
  test('deve validar um cpf', () => {
    const validator = new CpfOrCnpjValidator('cpf')
    const cpf = '17088579740'
    const result = validator.validate({ cpf })
    expect(result).toBe(null)
  })
  test('deve validar um cnpj', () => {
    const validator = new CpfOrCnpjValidator('cnpj')
    const cnpj = '22.602.383/0001-00'
    const result = validator.validate({ cnpj })
    expect(result).toBe(null)
  })

  test('deve retornar erro se um cpf ou cnpj for inválido', () => {
    const validator = new CpfOrCnpjValidator('cnpj')
    const cnpj = '22.602.383/0001-0'
    const result = validator.validate({ cnpj })
    expect(result).toEqual(new Error('CNPJ ou CPF inválidos'))
  })
})
