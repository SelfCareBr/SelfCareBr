export function isCurrencyValid(currency: number) {
  if (!verifyDecimal(currency.toString())) return false

  return true
}

function verifyDecimal(currency: string) {
  const [, decimal] = currency.toString().split('.')

  if (decimal) return false

  return true
}
