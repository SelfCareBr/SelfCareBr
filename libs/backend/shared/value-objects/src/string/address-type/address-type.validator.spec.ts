import { isAddressTypeValid } from './address-type.validator'

const VALID_ADDRESS_TYPE = ['RESIDENTIAL', 'COMERCIAL']

const INVALID_ADDRESS_TYPE = ['invalid']

describe('AddressType Validator', () => {
  test.each(VALID_ADDRESS_TYPE)('Deve aceitar um tipo de endereço válido', function (addressType) {
    expect(isAddressTypeValid(addressType)).toBe(true)
  })

  test.each(INVALID_ADDRESS_TYPE)(
    'Não deve aceitar um tipo de endereço inválido',
    function (addressType) {
      expect(isAddressTypeValid(addressType)).toBe(false)
    }
  )

  test('Não deve aceitar um tipo de endereço que não seja uma string', () => {
    const addressType = 1234
    expect(isAddressTypeValid(addressType as any)).toBeFalsy()
  })
})
