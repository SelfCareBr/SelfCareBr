export function isImageNameValid(imageName: string) {
  if (hasInvalidChars(imageName)) return false
  return true
}

function hasInvalidChars(imageName: string) {
  if (imageName.includes('/')) return true
  if (imageName.includes('\\')) return true
  if (imageName.includes(' ')) return true
  return false
}
