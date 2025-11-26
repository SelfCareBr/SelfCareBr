export function isRawBodyBufferValid(value: Buffer) {
  if (!Buffer.isBuffer(value)) return false

  return value.length > 0
}
