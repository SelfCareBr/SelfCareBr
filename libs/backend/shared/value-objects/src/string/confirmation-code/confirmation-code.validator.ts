export function isConfirmationCodeValid(code: string) {
  if (!hasOnly6Numbers(code)) return false
  return true
}

function hasOnly6Numbers(code: string) {
  const regularExpression = /^\d{6}$/g
  return regularExpression.test(code)
}
