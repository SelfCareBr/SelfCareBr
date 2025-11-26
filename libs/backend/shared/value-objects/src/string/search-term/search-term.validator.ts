const MAX_LENGTH = 50
const MIN_LENGTH = 1

export function isSearchTermValid(searchTerm: string): boolean {
  if (!validNumberOfDigits(searchTerm)) return false
  return true
}

function validNumberOfDigits(searchTerm: string) {
  return searchTerm.length >= MIN_LENGTH && searchTerm.length <= MAX_LENGTH
}
