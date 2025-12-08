export function crpFormatter(rawCrp: string): string {
  const value = (rawCrp ?? '').toString()
  // Keep only digits for storage, like CPF
  return value.replace(/\D/g, '')
}
