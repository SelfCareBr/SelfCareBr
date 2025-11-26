import { faker } from '@faker-js/faker'

import { RequiredFieldValidator } from './required-field.validator'

const makeSut = (field: string): RequiredFieldValidator => new RequiredFieldValidator(field)

describe(RequiredFieldValidator.name, () => {
  test('deve retornar erro se o campo estiver vazio', () => {
    const field = faker.database.column()
    const sut = makeSut(field)
    const result = sut.validate({ [field]: '' })

    expect(result).toEqual(new Error(`Campo Obrigatório`))
  })

  test('deve retornar nulo se o campo não for vazio', () => {
    const field = faker.database.column()
    const sut = makeSut(field)

    const result = sut.validate({ [field]: faker.lorem.word() })

    expect(result).toBeNull()
  })
})
