import { currencyToString } from './currency.to-string'

describe('CurrencyToString', () => {
  test('Deve formatar com unidades de centavos', () => {
    const formattedCurrency = currencyToString(275)
    expect(formattedCurrency).toEqual('R$ 2,75')
  })

  test('Deve formatar com unidades de milhar', () => {
    const formattedCurrency = currencyToString(3124567234)
    expect(formattedCurrency).toEqual('R$ 31.245.672,34')
  })

  test('Deve formatar valor zero', () => {
    const formattedCurrency = currencyToString(0)
    expect(formattedCurrency).toEqual('R$ 0,00')
  })
})
