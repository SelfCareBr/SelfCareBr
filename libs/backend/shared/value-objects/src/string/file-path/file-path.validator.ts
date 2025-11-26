export function isFilePathValid(filePath: string) {
  if (!hasPathPattern(filePath)) return false
  return true
}

function hasPathPattern(filePath: string): boolean {
  const filePathRegex = /^[a-zA-Z0-9/\\\-:._\s]+$/

  return filePathRegex.test(filePath)
}
