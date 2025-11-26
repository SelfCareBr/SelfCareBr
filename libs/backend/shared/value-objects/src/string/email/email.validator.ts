const MAX_EMAIL_SIZE = 320
const MAX_LOCAL_SIZE = 64
const MAX_DOMAIN_SIZE = 255

export function isEmailValid(email: string): boolean {
  return isValid(email)
}

export function isValid(email: string): boolean {
  if (tooLarge(email, MAX_EMAIL_SIZE) || nonConformant(email)) return false

  const [local, domain] = email.split('@')
  if (tooLarge(local, MAX_LOCAL_SIZE) || tooLarge(domain, MAX_DOMAIN_SIZE)) return false

  if (somePartIsTooLargeIn(domain)) return false

  return true
}

function tooLarge(str: string, maxSize: number): boolean {
  if (str.length > maxSize) return true
  return false
}

function nonConformant(email: string): boolean {
  const emailRegex =
    /^[-!#$%&'*+/0-9=?A-Z^_a-z`{|}~](\.?[-!#$%&'*+/0-9=?A-Z^_a-z`{|}~])*@[a-zA-Z0-9](-*\.?[a-zA-Z0-9])*\.[a-zA-Z](-?[a-zA-Z0-9])+$/

  return !emailRegex.test(email)
}

function somePartIsTooLargeIn(domain: string): boolean {
  const maxPartSize = 63
  const domainParts = domain.split('.')
  return domainParts.some(function (part) {
    return part.length > maxPartSize
  })
}
