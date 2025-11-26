import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { OnlyWithEstablishments } from './only-with-establishments.vo'

const VALID_TRUE = true
const VALID_FALSE = false
const INVALID_VALUE = 'true' as any

describe('Value object - OnlyWithEstablishments', () => {
  test('Deve aceitar valor válido (true)', () => {
    const onlyWithEstablishmentsOrError = OnlyWithEstablishments.create(VALID_TRUE)

    expect(onlyWithEstablishmentsOrError.isRight()).toBeTruthy()
    expect(onlyWithEstablishmentsOrError.value).toBeInstanceOf(OnlyWithEstablishments)

    const onlyWithEstablishments = onlyWithEstablishmentsOrError.value as OnlyWithEstablishments
    expect(onlyWithEstablishments.value).toEqual(VALID_TRUE)
  })

  test('Deve aceitar valor válido (false)', () => {
    const onlyWithEstablishmentsOrError = OnlyWithEstablishments.create(VALID_FALSE)

    expect(onlyWithEstablishmentsOrError.isRight()).toBeTruthy()
    expect(onlyWithEstablishmentsOrError.value).toBeInstanceOf(OnlyWithEstablishments)

    const onlyWithEstablishments = onlyWithEstablishmentsOrError.value as OnlyWithEstablishments
    expect(onlyWithEstablishments.value).toEqual(VALID_FALSE)
  })

  test('Não deve aceitar valor inválido', () => {
    const onlyWithEstablishmentsOrError = OnlyWithEstablishments.create(INVALID_VALUE)

    expect(onlyWithEstablishmentsOrError.isLeft()).toBeTruthy()
    expect(onlyWithEstablishmentsOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const onlyWithEstablishmentsOrError = OnlyWithEstablishments.create(VALID_TRUE)

    expect(onlyWithEstablishmentsOrError.isRight()).toBeTruthy()
    expect(onlyWithEstablishmentsOrError.value).toBeInstanceOf(OnlyWithEstablishments)

    const onlyWithEstablishments = onlyWithEstablishmentsOrError.value as OnlyWithEstablishments

    expect(onlyWithEstablishments.toString()).toEqual(VALID_TRUE.toString())
  })
})
