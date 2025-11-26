export function isAddressNumberValid(value: string): boolean {
  const MIN_LENGTH = 1
  const MAX_LENGTH = 10

  if (value.length < MIN_LENGTH || value.length > MAX_LENGTH) {
    return false
  }

  if (value.trim().length === 0) {
    return false
  }

  const addressNumberRegex = /^[0-9A-Za-z\s\-/\\#°ºª]+$/
  if (!addressNumberRegex.test(value.trim())) {
    return false
  }

  return true
}
