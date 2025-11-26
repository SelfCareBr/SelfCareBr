import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { phoneToString } from './phone.to-string'
import { Phone } from './phone.vo'

const VALID_PHONE_UNFORMATTED = '+55(99)99999-9999'
const VALID_PHONE_FORMATTED = '5599999999999'
const INVALID_PHONE = '99(99)99999-9999'

describe('Value object - Phone', () => {
  test('Deve aceitar telefones válidos', () => {
    const phoneOrError = Phone.create(VALID_PHONE_UNFORMATTED)
    expect(phoneOrError.isRight()).toBeTruthy()
    expect(phoneOrError.value).toBeInstanceOf(Phone)

    const phone = phoneOrError.value as Phone
    expect(phone.value).toEqual(VALID_PHONE_FORMATTED)
  })

  test('Não deve aceitar telefones inválidos', () => {
    const phoneOrError = Phone.create(INVALID_PHONE)

    expect(phoneOrError.isLeft()).toBeTruthy()
    expect(phoneOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um telefone que não seja uma string', () => {
    const phoneOrError = Phone.create(32123125 as any)

    expect(phoneOrError.isLeft()).toBeTruthy()
    expect(phoneOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const phoneOrError = Phone.create(VALID_PHONE_UNFORMATTED)

    expect(phoneOrError.isRight()).toBeTruthy()
    expect(phoneOrError.value).toBeInstanceOf(Phone)

    const phone = phoneOrError.value as Phone

    expect(phone.toString()).toEqual(phoneToString(VALID_PHONE_UNFORMATTED))
  })
})
