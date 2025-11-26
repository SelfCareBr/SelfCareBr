export const invoiceMask = {
  apply: (value?: string): string => {
    if (!value) return ''
    const onlyAlphaCharacters = value.replace(/\D/g, '')
    return onlyAlphaCharacters.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  },
  restore: (value?: string): string => {
    if (!value) return ''
    return value.replace(/\D/g, '')
  },
}
