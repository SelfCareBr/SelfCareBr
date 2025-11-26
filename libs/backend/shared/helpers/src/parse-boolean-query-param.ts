export function parseBooleanQueryParam(value: string) {
  if (value === 'false') return false
  if (value === 'true') return true
  return null
}
