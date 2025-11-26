export function currencyToString(value: number): string {
  const currencyFormatted = 'R$ ' + (value / 100).toLocaleString('pt-BR')
  const [, decimal] = currencyFormatted.split(',').map((num) => parseInt(num))

  if (!decimal) return currencyFormatted + ',00'
  if (decimal.toString().length === 1) return currencyFormatted + '0'

  return currencyFormatted
}
