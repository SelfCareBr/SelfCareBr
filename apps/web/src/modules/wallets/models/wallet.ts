export type WalletTransactionModel = {
  id: string
  type: string
  status: string
  amount: number
  referenceId: string | null
  direction: 'in' | 'out'
  createdAt: string
}

export type WalletModel = {
  id: string
  balance: number
  transactions: WalletTransactionModel[]
}
