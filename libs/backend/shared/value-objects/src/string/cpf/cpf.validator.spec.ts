import { isCpfValid } from './cpf.validator'
import { DELETED_CPF_INPUT } from './cpf.vo'

const wrongSameDigitCpf = [
  '111.111.111-11',
  '222.222.222-22',
  '333.333.333-33',
  '444.444.444-44',
  '555.555.555-55',
  '666.666.666-66',
  '777.777.777-77',
  '888.888.888-88',
  '999.999.999-99',
]

describe('Cpf Validator', () => {
  test('Deve aceitar um cpf de um usuário deletado', () => {
    expect(isCpfValid(DELETED_CPF_INPUT)).toBeTruthy()
  })
  test('Deve validar um cpf sem formatação', function () {
    const isValid = isCpfValid('93541134780')
    expect(isValid).toBeTruthy()
  })

  test('Deve validar um cpf com formatação', function () {
    const isValid = isCpfValid('935.411.347-80')
    expect(isValid).toBeTruthy()
  })

  test.each(wrongSameDigitCpf)(
    'Deve validar um cpf inválido com todos os números iguais',
    function (cpf) {
      const isValid2 = isCpfValid(cpf)
      expect(isValid2).toBeFalsy()
    }
  )

  test('Deve validar um cpf válido sem pontos e traços', function () {
    const isValid = isCpfValid('93541134780')
    expect(isValid).toBeTruthy()
  })

  test('Deve validar um cpf válido com alguns pontos', function () {
    const isValid = isCpfValid('935.411.34780')
    expect(isValid).toBeTruthy()
  })
})
