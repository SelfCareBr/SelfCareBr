import { EqualStringValidator } from './equal-string.validator'

describe(EqualStringValidator.name, () => {
  test('deve retornar erro se campo validado for diferente que campo comparado', () => {
    const errorMessage = 'message'
    const validator = new EqualStringValidator('newPassword', 'confirmNewPassword', errorMessage)

    const input = { newPassword: 'senha', confirmNewPassword: 'senhaForte' }
    const result = validator.validate(input)
    expect(result).toBeInstanceOf(Error)
    expect(result?.message).toBe(errorMessage)
  })

  test('deve retornar nulo se campo validado não for definido', () => {
    const validator = new EqualStringValidator('newPassword', 'confirmNewPassword', 'error')

    const input = { amount: 'senha' }
    const result = validator.validate(input)
    expect(result).toBeNull()
  })

  test('deve retornar nulo se campo validado for igual que valor comparado', () => {
    const validator = new EqualStringValidator('newPassword', 'confirmNewPassword', 'error')

    const input = { newPassword: 'senha', confirmNewPassword: 'senha' }
    const result = validator.validate(input)
    expect(result).toBeNull()
  })
})
