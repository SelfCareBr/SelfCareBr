const ALLOWED_TYPES = new Set<string>(['deposit', 'transfer', 'withdraw'])

export function isWalletTransactionTypeValid(value: string): boolean {
  return ALLOWED_TYPES.has(value.trim().toLowerCase())
}
