const MIN_IMAGE_ROTATION = 0
const MAX_IMAGE_ROTATION = 360

export function isImageRotationValid(imageRotation: number) {
  if (!verifyRange(imageRotation)) return false

  return true
}

function verifyRange(imageRotation: number) {
  return !(imageRotation < MIN_IMAGE_ROTATION || imageRotation > MAX_IMAGE_ROTATION)
}
