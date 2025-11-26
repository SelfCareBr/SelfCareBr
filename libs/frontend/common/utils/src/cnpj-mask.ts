export const cnpjMask = {
  apply: (v?: string) => {
    if (!v) return ''

    v = v.replace(/\D/g, '')

    if (v.length <= 2) {
      v = v.replace(/^(\d{2})/, '$1')
    } else if (v.length <= 5) {
      v = v.replace(/^(\d{2})(\d{0,3})/, '$1.$2')
    } else if (v.length <= 8) {
      v = v.replace(/^(\d{2})(\d{3})(\d{0,3})/, '$1.$2.$3')
    } else if (v.length <= 12) {
      v = v.replace(/^(\d{2})(\d{3})(\d{3})(\d{0,4})/, '$1.$2.$3/$4')
    } else if (v.length <= 14) {
      v = v.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{0,2})/, '$1.$2.$3/$4-$5')
    } else {
      v = v.slice(0, 14)
    }

    return v
  },

  restore: (v?: string) => {
    if (!v) return ''

    const cnpj = v.replace(/\D/g, '')

    return cnpj
  },
}
