export function isCrpValid(rawCrp: string) {
  if (typeof rawCrp !== 'string') return false

  const value = rawCrp
    .trim()
    .toUpperCase()
    .replace(/^CRP\s*/, '')

  const regex = /^[0-9]{2}\/[0-9]{5,6}(-[A-Z]{2})?$/
  return regex.test(value)
}
