export function isCrpValid(rawCrp: string) {
  if (typeof rawCrp !== 'string') return false
  const digits = rawCrp.replace(/\D/g, '')
  return digits.length === 7 || digits.length === 8
}
