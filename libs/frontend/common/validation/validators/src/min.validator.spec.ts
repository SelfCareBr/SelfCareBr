import { faker } from '@faker-js/faker'

import { MinValidator } from './min.validator'

const makeSut = (field: string, min: number): MinValidator => new MinValidator(field, min)

describe(MinValidator.name, () => {
  test('deve aceitar campo vazio', () => {
    const field = faker.database.column()
    const sut = makeSut(field, 1)
    const result = sut.validate({ [field]: null })

    expect(result).toBeNull()
  })

  test('deve aceitar string vazia', () => {
    const field = faker.database.column()
    const sut = makeSut(field, 1)
    const result = sut.validate({ [field]: '' })

    expect(result).toBeNull()
  })

  test('deve retornar erro se campo não for de tipo válido', () => {
    const invalidValue = true

    const field = faker.database.column()
    const sut = makeSut(field, 1)

    const result = sut.validate({ [field]: invalidValue })

    expect(result?.message).toBe('Tipo do campo inválido')
  })

  describe('Campo do tipo "number"', () => {
    test('deve retornar erro se número não for maior que o mínimo', () => {
      const min = 1
      const field = faker.database.column()
      const sut = makeSut(field, min)

      const result = sut.validate({ [field]: 0 })

      expect(result?.message).toBe(`O valor mínimo é ${min}`)
    })

    test('deve aceitar valor igual ao mínimo', () => {
      const min = 1
      const field = faker.database.column()
      const sut = makeSut(field, min)

      const result = sut.validate({ [field]: min })

      expect(result).toBeNull()
    })

    test('deve aceitar valor maior que o mínimo', () => {
      const min = 1
      const field = faker.database.column()
      const sut = makeSut(field, min)

      const result = sut.validate({ [field]: min + 1 })

      expect(result).toBeNull()
    })
  })

  describe('Campo do tipo "string"', () => {
    test('deve retornar erro se string não for maior que mínimo', () => {
      const min = 2
      const field = faker.database.column()
      const sut = makeSut(field, min)

      const result = sut.validate({ [field]: 'a' })

      expect(result?.message).toBe(`Campo deve ter ao menos ${min} caracteres`)
    })

    test('deve aceitar string com mínimo de caracteres', () => {
      const min = 1
      const field = faker.database.column()
      const sut = makeSut(field, min)

      const result = sut.validate({ [field]: 'a' })

      expect(result).toBeNull()
    })

    test('deve aceitar string maior que o mínimo de caracteres', () => {
      const min = 1
      const field = faker.database.column()
      const sut = makeSut(field, min)

      const result = sut.validate({ [field]: 'aa' })

      expect(result).toBeNull()
    })
  })
})
