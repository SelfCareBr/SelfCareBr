import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { Birthday } from './birthday.vo'

const VALID_BIRTHDAY = '01/01/1995'
const INVALID_BIRTHDAY = '01/01/1899'

describe('Value Object - birthday', () => {
  test('Deve criar um birthday com data válida', () => {
    const birthdayOrError = Birthday.create(VALID_BIRTHDAY)

    expect(birthdayOrError.isRight()).toBeTruthy()
    expect(birthdayOrError.value).toBeInstanceOf(Birthday)

    const birthday = birthdayOrError.value as Birthday
    expect(birthday.value).toEqual(VALID_BIRTHDAY)
  })

  test('Não deve criar um birthday com data inválida', () => {
    const birthdayOrError = Birthday.create(INVALID_BIRTHDAY)

    expect(birthdayOrError.isLeft()).toBeTruthy()
    expect(birthdayOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um birthday com data que não seja uma string', () => {
    const birthdayOrError = Birthday.create(123 as any)

    expect(birthdayOrError.isLeft()).toBeTruthy()
    expect(birthdayOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const birthdayOrError = Birthday.create(VALID_BIRTHDAY)

    expect(birthdayOrError.isRight()).toBeTruthy()
    expect(birthdayOrError.value).toBeInstanceOf(Birthday)

    const birthday = birthdayOrError.value as Birthday

    expect(birthday.toString()).toEqual(VALID_BIRTHDAY)
  })
})
