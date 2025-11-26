export function isDocumentNameValid(documentName: string) {
  if (hasInvalidChars(documentName)) return false
  return true
}

function hasInvalidChars(documentName: string) {
  if (documentName.includes('/')) return true
  if (documentName.includes('\\')) return true
  if (documentName.includes(' ')) return true
  return false
}
