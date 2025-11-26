const MINIMUM_MONTH = 1
const MAXIMUM_MONTH = 12
const VALID_CHARS_REGEX = /^\d+$/

export function isExpirationMonthValid(expirationMonth: string) {
  if (checkSpacesTrim(expirationMonth)) return false
  if (checkMinimumMonth(expirationMonth)) return false
  if (checkMaximumMonth(expirationMonth)) return false
  if (checkInvalidChars(expirationMonth)) return false
  return true
}

function checkSpacesTrim(expirationMonth: string) {
  return expirationMonth.startsWith(' ') || expirationMonth.endsWith(' ')
}

function checkMinimumMonth(expirationMonth: string) {
  return Number(expirationMonth) < MINIMUM_MONTH
}

function checkMaximumMonth(expirationMonth: string) {
  return Number(expirationMonth) > MAXIMUM_MONTH
}

function checkInvalidChars(expirationMonth: string) {
  return (
    !VALID_CHARS_REGEX.test(expirationMonth) ||
    expirationMonth.includes('[') ||
    expirationMonth.includes(']') ||
    expirationMonth.includes('`') ||
    expirationMonth.includes('\\')
  )
}
