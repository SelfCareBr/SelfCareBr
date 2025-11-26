export const phoneMask = {
  apply: (v: string | undefined) => {
    if (!v) return ''

    v = v.replace(/\D/g, '')

    if (v.length > 11) {
      v = v.slice(v.length - 11)
    }

    if (v.length <= 2) {
      v = v.replace(/^(\d{0,2})/, '($1')
    } else if (v.length <= 6) {
      v = v.replace(/^(\d{2})(\d{0,4})/, '($1) $2')
    } else if (v.length <= 10) {
      v = v.replace(/^(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3')
    } else if (v.length === 11) {
      v = v.replace(/^(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3')
    } else {
      v = v.slice(0, 11)
      v = v.replace(/^(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3')
    }

    return v
  },

  restore: (v: string | undefined) => {
    if (!v) return ''
    let digits = v.replace(/\D/g, '')
    if (digits.length > 11) {
      digits = digits.slice(digits.length - 11)
    }
    return digits
  },
}
