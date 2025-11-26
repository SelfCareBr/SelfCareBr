export const quantityMask = {
  apply: (value?: number): string => {
    const valueOrZero = value ?? 0

    const newValue = (valueOrZero / 100).toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
    return newValue
  },
  restore: (value?: string): number => {
    value = value?.replace(/\D/g, '')
    return parseInt(value || '0')
  },
}
