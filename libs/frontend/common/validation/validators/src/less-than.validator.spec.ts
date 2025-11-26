import { LessThanValidator } from './less-than.validator'

describe(LessThanValidator.name, () => {
  test('deve retornar erro se campo validado for menor que campo comparado', () => {
    const errorMessage = 'message'
    const validator = new LessThanValidator('discount', 'amount', errorMessage)

    const input = { amount: '50', discount: '100' }
    const result = validator.validate(input)
    expect(result).toBeInstanceOf(Error)
    expect(result?.message).toBe(errorMessage)
  })

  test('deve retornar nulo se campo validado não for definido', () => {
    const validator = new LessThanValidator('discount', 'amount', 'error')

    const input = { amount: '100' }
    const result = validator.validate(input)
    expect(result).toBeNull()
  })

  test('deve retornar nulo se campo comparado não for definido', () => {
    const validator = new LessThanValidator('discount', 'amount', 'error')

    const input = { discount: '100' }
    const result = validator.validate(input)
    expect(result).toBeNull()
  })

  test('deve retornar nulo se campo validado for maior que valor comparado', () => {
    const validator = new LessThanValidator('discount', 'amount', 'error')

    const input = { amount: '100', discount: '50' }
    const result = validator.validate(input)
    expect(result).toBeNull()
  })
})
