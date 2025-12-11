export function crpToString(value: string): string {
  const digits = (value ?? '').toString().replace(/\D/g, '')
  if (digits.length <= 2) return `CRP ${digits}`
  const prefix = digits.slice(0, 2)
  const suffix = digits.slice(2)
  return `CRP ${prefix}/${suffix}`
}
