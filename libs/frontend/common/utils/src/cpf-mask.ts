export const cpfMask = {
  apply: (v?: string) => {
    if (!v) return ''

    v = v.replace(/\D/g, '')

    if (v.length <= 14) {
      v = v.replace(/(\d{3})(\d)/, '$1.$2')
      v = v.replace(/(\d{3})(\d)/, '$1.$2')
      v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2')
    } else {
      v = v.replace(/^(\d{2})(\d)/, '$1.$2')
      v = v.replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
      v = v.replace(/\.(\d{3})(\d)/, '.$1/$2')
      v = v.replace(/(\d{4})(\d)/, '$1-$2')
    }

    return v
  },

  restore: (value?: string) => {
    if (!value) return ''

    return value.replace(/\D/g, '')
  },
}
