export const zipCodeMask = {
  apply: (v: string | undefined) => {
    if (!v) return ''

    v = v.replace(/\D/g, '')

    if (v.length <= 5) {
      v = v.replace(/^(\d{0,5})/, '$1')
    } else {
      v = v.replace(/^(\d{5})(\d{0,3}).*/, '$1-$2')
    }

    return v
  },
  restore: (v: string | undefined) => {
    if (!v) return ''
    return v.replace(/\D/g, '')
  },
}
