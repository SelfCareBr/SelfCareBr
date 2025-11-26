export type BillingProviderName = 'stripe' | 'fake'

export type BillingProviderCustomer = {
  id: string
  internalUserId: string
}

export type BillingPaymentMethod = {
  id: string
  last4: string
  brand: string
  expMonth: string
  expYear: string
}

export type BillingProduct = {
  id: string
  name: string
}

export type BillingPrice = {
  id: string
  productId: string
}

export type CreateProductInput = {
  name: string
}

export type CreatePriceInput = {
  productId: string
  amount: number
  currency: string
  intervalCount?: number
}
