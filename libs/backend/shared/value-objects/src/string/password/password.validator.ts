export function isPasswordValid(password: string): boolean {
  if (noNumberIn(password) || tooShort(password)) return false
  return true
}

function noNumberIn(password: string) {
  return !/\d/.test(password)
}

function tooShort(password: string) {
  return password.length < 8
}
