import { describe, test } from 'vitest'

import { FamilyNameValidator } from './family-name.validator'

describe(FamilyNameValidator.name, () => {
  test('deve retornar erro se nome não tiver sobrenome', () => {
    const validator = new FamilyNameValidator('name')
    const name = 'John'
    const result = validator.validate({ name })
    expect(result).toBeInstanceOf(Error)
  })
  test('deve aceitar nome com sobrenome', () => {
    const validator = new FamilyNameValidator('name')
    const name = 'Any Name'
    const result = validator.validate({ name })
    expect(result).toBeNull()
  })
  test('deve aceitar um sobrenome com um caractere', () => {
    const validator = new FamilyNameValidator('name')
    const name = 'Marcelo S'
    const result = validator.validate({ name })
    expect(result).toBeNull()
  })
  test('deve aceitar um nome com mais de um sobrenome', () => {
    const validator = new FamilyNameValidator('name')
    const name = 'John Wick Jr'
    const result = validator.validate({ name })
    expect(result).toBeNull()
  })
})
