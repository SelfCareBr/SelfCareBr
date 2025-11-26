export function isSequentialIdValid(sequentialId: number) {
  if (!isInteger(sequentialId)) return false
  if (!isPositive(sequentialId)) return false
  return true
}

function isInteger(sequentialId: number) {
  const [, decimal] = sequentialId.toString().split('.')

  if (decimal) return false

  return true
}

function isPositive(sequentialId: number) {
  return sequentialId >= 0
}
