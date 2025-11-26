import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { AddressType, AddressTypes } from './address-type.vo'

const VALID_TYPE_VALUE = AddressTypes.RESIDENTIAL
const INVALID_TYPE_VALUE = 'invalid'

describe('Value object - AddressType', () => {
  test('Deve aceitar um estado válido', () => {
    const addressTypeOrError = AddressType.create(VALID_TYPE_VALUE)

    expect(addressTypeOrError.isRight()).toBeTruthy()
    expect(addressTypeOrError.value).toBeInstanceOf(AddressType)

    const addressType = addressTypeOrError.value as AddressType
    expect(addressType.value).toEqual(VALID_TYPE_VALUE)
  })

  test('Não deve aceitar um tipo de endereço inválido', () => {
    const addressTypeOrError = AddressType.create(INVALID_TYPE_VALUE as unknown as AddressTypes)

    expect(addressTypeOrError.isLeft()).toBeTruthy()
    expect(addressTypeOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um tipo de endereço que não seja um AddressTypeValues', () => {
    const addressTypeOrError = AddressType.create(INVALID_TYPE_VALUE)

    expect(addressTypeOrError.isLeft()).toBeTruthy()
    expect(addressTypeOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const addressTypeOrError = AddressType.create(VALID_TYPE_VALUE)

    expect(addressTypeOrError.isRight()).toBeTruthy()
    expect(addressTypeOrError.value).toBeInstanceOf(AddressType)

    const addressType = addressTypeOrError.value as AddressType

    expect(addressType.toString()).toEqual(VALID_TYPE_VALUE)
  })
})
