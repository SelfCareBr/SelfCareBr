export function crpFormatter(rawCrp: string): string {
  const upper = (rawCrp ?? '').toString().trim().toUpperCase()
  const withoutPrefix = upper.replace(/^CRP\s*/, '')

  const normalized = withoutPrefix.replace(/\s+/g, '')
  return normalized
}
