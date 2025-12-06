export type PaymentStatus = 'pending' | 'succeeded' | 'failed' | 'refunded'
export type PayoutStatus = 'processing' | 'succeeded' | 'failed'

export type CreatePaymentIntentInput = {
  amountCents: number
  currency?: string
  description?: string
  metadata?: Record<string, string | number | boolean | null | undefined>
}

export type PaymentIntent = {
  id: string
  status: PaymentStatus
  amountCents: number
  currency: string
  description?: string
  metadata?: Record<string, unknown>
}

export type CreatePayoutInput = {
  amountCents: number
  destination: {
    type: 'pix' | 'bank_account'
    value: string
  }
  metadata?: Record<string, string | number | boolean | null | undefined>
}

export type Payout = {
  id: string
  status: PayoutStatus
  amountCents: number
  destination: CreatePayoutInput['destination']
  metadata?: Record<string, unknown>
}

export interface PaymentsProviderInterface {
  createPaymentIntent(input: CreatePaymentIntentInput): Promise<PaymentIntent>
  refundPayment(paymentId: string, amountCents?: number): Promise<PaymentIntent | null>
  getPaymentStatus(paymentId: string): Promise<PaymentIntent | null>
  createPayout(input: CreatePayoutInput): Promise<Payout>
  getPayoutStatus(payoutId: string): Promise<Payout | null>
}
