export const creditCardNumberMask = {
  apply: (value?: string) => {
    if (!value) return ''

    value = value.replace(/\D/g, '')

    value = value.replace(/(\d{4})(\d)/, '$1 $2')

    value = value.replace(/(\d{4})(\d)/, '$1 $2')

    value = value.replace(/(\d{4})(\d)/, '$1 $2')

    value = value.replace(/(\d{4})(\d)/, '$1 $2')

    return value
  },

  restore: (v?: string) => {
    if (!v) return ''
    return v
  },
}
