import { describe, test } from 'vitest'

import { CpfValidator } from './cpf.validator'

const invalidCpfs = [
  '000.000.000-0',
  '111.111.111-11',
  '222.222.222-22',
  '333.333.333-33',
  '444.444.444-44',
  '555.555.555-55',
  '666.666.666-66',
  '777.777.777-77',
  '888.888.888-88',
  '999.999.999-99',
  '000.000.000-00',
]

describe(CpfValidator.name, () => {
  test('deve validar um cpf sem formatação', () => {
    const validator = new CpfValidator('cpf')
    const input = { cpf: '12366326726' }
    const errors = validator.validate(input)
    expect(errors).toBeNull()
  })

  test('deve validar um cpf com formatação', () => {
    const validator = new CpfValidator('cpf')
    const input = { cpf: '123.663.267-26' }
    const errors = validator.validate(input)
    expect(errors).toBeNull()
  })

  test.each(invalidCpfs)(
    'Deve validar um cpf inválido com todos os números iguais',
    function (cpf) {
      const validator = new CpfValidator('cpf')
      const input = { cpf: cpf }
      const errors = validator.validate(input)
      expect(errors).toBeInstanceOf(Error)
    }
  )

  test('deve validar um cpf sem pontos e traços', () => {
    const validator = new CpfValidator('cpf')
    const input = { cpf: '12366326726' }
    const errors = validator.validate(input)
    expect(errors).toBeNull()
  })

  test('Deve validar um cpf válido com alguns pontos', function () {
    const validator = new CpfValidator('cpf')
    const input = { cpf: '935.411.347-80' }
    const errors = validator.validate(input)
    expect(errors).toBeNull()
  })
})
