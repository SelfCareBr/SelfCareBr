export type CurrencyMaskValueType = 'positive' | 'negative'

type CurrencyMaskOptions = {
  valueType?: CurrencyMaskValueType
  countryCode?: string
}

const countryLocaleMap = {
  br: { value: 'pt-BR', currency: 'BRL' },
  us: { value: 'en-US', currency: 'USD' },
}

export const currencyMask = (options?: CurrencyMaskOptions) => {
  const valueType = options?.valueType ?? 'positive'

  const countryCode = options?.countryCode ?? 'br'
  const locale =
    countryLocaleMap[countryCode as keyof typeof countryLocaleMap] ?? countryLocaleMap['br']

  return {
    apply: (value?: number): string => {
      const valueOrZero = value ?? 0
      return (valueOrZero / 100).toLocaleString(locale.value, {
        style: 'currency',
        currency: locale.currency,
      })
    },
    restore: (value?: string): number => {
      value = value?.replace(/\D/g, '')
      return valueType === 'negative' ? -parseInt(value || '0') : parseInt(value || '0')
    },
  }
}
