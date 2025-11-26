const MIN_LENGTH = 10
const MAX_LENGTH = 1000

export function isDescriptionValid(description: string): string | null {
  return isValid(description)
}

function isValid(description: string): string | null {
  if (lessThan(description)) return 'Abaixo do mínimo'

  if (greaterThan(description)) return 'Passou do limite'

  return null
}

function greaterThan(str: string): boolean {
  if (str.length > MAX_LENGTH) return true
  return false
}

function lessThan(str: string): boolean {
  if (str.length !== 0 && str.length < MIN_LENGTH) return true
  return false
}
