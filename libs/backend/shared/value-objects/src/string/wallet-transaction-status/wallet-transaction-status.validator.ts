const ALLOWED_STATUS = new Set<string>(['pending', 'completed', 'failed'])

export function isWalletTransactionStatusValid(value: string): boolean {
  return ALLOWED_STATUS.has(value.trim().toLowerCase())
}
