export function isSpecialtyValid(value: string) {
  if (typeof value !== 'string') return false
  const trimmed = value.trim()
  if (trimmed.length < 2 || trimmed.length > 40) return false
  // Letters, numbers, spaces, hyphens and slashes
  return /^[A-Za-zÀ-ÿ0-9\s\-/]+$/.test(trimmed)
}
