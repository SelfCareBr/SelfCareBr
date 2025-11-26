export function isChainIndexValid(chainIndex: number) {
  if (chainIndex < 0) return false
  if (!verifyCountDecimal(chainIndex.toString())) return false

  return true
}

function verifyCountDecimal(chainIndex: string) {
  const [, decimal] = chainIndex.toString().split('.')

  if (decimal && decimal.length > 0) return false

  return true
}
