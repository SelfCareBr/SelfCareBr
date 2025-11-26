export function extractOriginalFileName(url: string): string {
  const fileNameWithHash = url.split('/').pop()
  if (!fileNameWithHash) return ''

  if (!fileNameWithHash.includes('-')) {
    return fileNameWithHash
  }

  const [, ...rest] = fileNameWithHash.split('-')
  return rest.join('-')
}
