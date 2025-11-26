const BOLETO_BAR_CODE_LENGTH = 44

export const boletoCodeMask = {
  apply: (value?: string): string => {
    if (!value) return ''

    value = value.replace(/\D/g, '')

    if (value.length === BOLETO_BAR_CODE_LENGTH) return value

    value = value.replace(/(\d{5})(\d)/, '$1.$2')
    value = value.replace(/(\d{5})(\d)/, '$1 $2')
    value = value.replace(/(\d{5})(\d)/, '$1.$2')
    value = value.replace(/(\d{6})(\d)/, '$1 $2')
    value = value.replace(/(\d{6} \d{5})(\d)/, '$1.$2')

    value = value.replace(/(\.\d{6} \d{5}\.\d{6})(\d)/, '$1 $2')
    value = value.replace(/(\.\d{6} \d{5}\.\d{6} \d{1})(\d)/, '$1 $2')

    return value
  },
  restore: (value?: string): string => {
    if (!value) return ''
    return value.replace(/\D/g, '')
  },
}
