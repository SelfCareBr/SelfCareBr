import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { ExpiresAt } from './expires-at.vo'

describe('Value object - ExpiresAt', () => {
  test('Deve aceitar ExpiresAt válidos', () => {
    const newDate = new Date()
    const expiresAtOrError = ExpiresAt.create(newDate)
    expect(expiresAtOrError.isRight()).toBeTruthy()
    expect(expiresAtOrError.value).toBeInstanceOf(ExpiresAt)

    const expiresAt = expiresAtOrError.value as ExpiresAt
    expect(expiresAt.value).toEqual(newDate)
  })

  test('Não deve aceitar ExpiresAt inválidos', () => {
    const expiresAtOrError = ExpiresAt.create('01/01/2022' as any)
    expect(expiresAtOrError.isLeft()).toBeTruthy()
    expect(expiresAtOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um ExpiresAt que não seja um date', () => {
    const expiresAtOrError = ExpiresAt.create('12/01/2000' as any)

    expect(expiresAtOrError.isLeft()).toBeTruthy()
    expect(expiresAtOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve aceitar uma data de formato inválido', () => {
    const expiresAtOrError = ExpiresAt.create(new Date('2000-32-80'))

    expect(expiresAtOrError.isLeft()).toBeTruthy()
  })

  test('Deve formatar pra string corretamente', () => {
    const newDate = new Date('2019-01-05T05:24:00.000Z')
    const expiresAtOrError = ExpiresAt.create(newDate)

    expect(expiresAtOrError.isRight()).toBeTruthy()
    expect(expiresAtOrError.value).toBeInstanceOf(ExpiresAt)

    const expiresAt = expiresAtOrError.value as ExpiresAt

    expect(expiresAt.toString()).toEqual('05/01/2019 05:24:00')
  })
})
