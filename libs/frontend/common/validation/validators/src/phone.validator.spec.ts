import { PhoneValidator } from './phone.validator'

const validPhone = ['(99)99999-9999', '99999999999', '(21) 99999-9999']

const invalidPhone = ['', '99', '2199', '+5599999999999', '(00) 99999-9999']

describe(PhoneValidator.name, () => {
  test.each(validPhone)('deve aceitar um telefone válido', function (phone) {
    const validator = new PhoneValidator('phone')
    const validPhone = { phone: phone }
    const result = validator.validate(validPhone)
    expect(result).toBeNull()
  })

  test.each(invalidPhone)('não deve aceitar um telefone inválido', function (phone) {
    const validator = new PhoneValidator('phone')
    const result = validator.validate({ phone })
    expect(result).toBeInstanceOf(Error)
  })
})
