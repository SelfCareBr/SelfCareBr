import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { Jwt } from './jwt.vo'

const VALID_JWT =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE2NTM1ODI0OTgsImV4cCI6MTY1NjE3NDQ5OCwic3ViIjoiYmI5MWZiMTMtYzZjMi00ZmFkLWE4YjEtYTNiM2ZiYTE0YmY4In0.ZUAa30RKGL7Zi-6OtAi8tCGvYB0YwMEH8LBTTgnwzWU'
const INVALID_JWT = '12345a'

describe('Value Object - Jwt', () => {
  test('Deve aceitar um Jwt válido', () => {
    const jwtOrError = Jwt.create(VALID_JWT)
    expect(jwtOrError.isRight()).toBeTruthy()
    expect(jwtOrError.value).toBeInstanceOf(Jwt)
  })

  test('Não deve aceitar um Jwt inválido', () => {
    const jwtOrError = Jwt.create(INVALID_JWT)
    expect(jwtOrError.isLeft()).toBeTruthy()
    expect(jwtOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um Jwt que não seja uma string', () => {
    const jwtOrError = Jwt.create(123321 as any)

    expect(jwtOrError.isLeft()).toBeTruthy()
    expect(jwtOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const jwtOrError = Jwt.create(VALID_JWT)
    expect(jwtOrError.isRight()).toBeTruthy()
    expect(jwtOrError.value).toBeInstanceOf(Jwt)

    const jwt = jwtOrError.value as Jwt

    expect(jwt.toString()).toEqual(VALID_JWT)
  })
})
