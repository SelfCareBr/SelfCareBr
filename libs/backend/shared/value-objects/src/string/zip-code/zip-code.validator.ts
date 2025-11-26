export function isZipCodeValid(value: string): boolean {
  const cleanValue = value.replace(/\D/g, '')

  if (cleanValue.length !== 8) {
    return false
  }

  if (/^(\d)\1{7}$/.test(cleanValue)) {
    return false
  }

  return true
}
