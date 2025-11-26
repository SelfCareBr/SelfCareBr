import { isCurrencyValid } from './currency.validator'

const validCurrency = [10055, 12609, 80, -950, 0, 123250450]
const invalidCurrency = [100.55, -8.6, 12234.5]

describe('Currency Validator', () => {
  test.each(validCurrency)('Deve aceitar um valor de currency válido', function (currency) {
    expect(isCurrencyValid(currency)).toBeTruthy()
  })

  test.each(invalidCurrency)('Não deve aceitar um valor de currency inválido', function (currency) {
    expect(isCurrencyValid(currency as any)).toBeFalsy()
  })
})
