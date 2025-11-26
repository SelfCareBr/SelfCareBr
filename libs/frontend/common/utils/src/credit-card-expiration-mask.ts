export const creditCardExpirationMask = {
  apply: (v?: string) => {
    if (!v) return ''

    v = v.replace(/\D/g, '')

    if (v.length > 2) {
      v = v.replace(/^(\d{2})(\d{1,2})/, '$1/$2')
    }

    return v
  },

  restore: (v?: string) => {
    if (!v) return ''
    return v
  },
}
