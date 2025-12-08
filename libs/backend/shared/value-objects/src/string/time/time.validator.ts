const TIME_FORMAT_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/

export function isTimeValid(time: string): boolean {
  if (typeof time !== 'string') return false

  const normalized = time.trim()

  return (
    TIME_FORMAT_REGEX.test(normalized) &&
    !normalized.includes('[') &&
    !normalized.includes(']') &&
    !normalized.includes('`') &&
    !normalized.includes('\\')
  )
}
