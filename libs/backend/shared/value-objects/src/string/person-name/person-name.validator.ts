const MAX_NAME_SIZE = 50
const VALID_NAME_REGEX = /^[\p{L}'-]{2,}(?:\s+[\p{L}\p{N}'-]+)+$/u

export function isPersonNameValid(name: string) {
  if (checkNameFormat(name)) return false
  if (checkSpacesTrim(name)) return false
  if (checkMaximumSize(name)) return false
  if (checkInvalidChars(name)) return false
  return true
}

function checkNameFormat(name: string) {
  return !VALID_NAME_REGEX.test(name)
}

function checkSpacesTrim(name: string) {
  return name.startsWith(' ') || name.endsWith(' ')
}

function checkMaximumSize(name: string) {
  return name.length > MAX_NAME_SIZE
}

function checkInvalidChars(name: string) {
  return name.includes('[') || name.includes(']') || name.includes('`') || name.includes('\\')
}
