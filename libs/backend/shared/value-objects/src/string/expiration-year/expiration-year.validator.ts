const MINIMUM_YEAR = new Date().getUTCFullYear()
const VALID_CHARS_REGEX = /^\d+$/

export function isExpirationYearValid(expirationYear: string) {
  if (checkSpacesTrim(expirationYear)) return false
  if (checkMinimumYear(expirationYear)) return false
  if (checkInvalidChars(expirationYear)) return false
  return true
}

function checkSpacesTrim(expirationYear: string) {
  return expirationYear.startsWith(' ') || expirationYear.endsWith(' ')
}

function checkMinimumYear(expirationYear: string) {
  return Number(expirationYear) < Number(MINIMUM_YEAR)
}

function checkInvalidChars(expirationYear: string) {
  return (
    !VALID_CHARS_REGEX.test(expirationYear) ||
    expirationYear.includes('[') ||
    expirationYear.includes(']') ||
    expirationYear.includes('`') ||
    expirationYear.includes('\\')
  )
}
