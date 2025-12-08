import { randomUUID } from 'crypto'

import {
  CreatePaymentIntentInput,
  CreatePayoutInput,
  PaymentIntent,
  PaymentsProviderInterface,
  Payout,
} from '../payment-provider.interface'

type PaymentRecord = PaymentIntent
type PayoutRecord = Payout

export class FakePaymentsProvider implements PaymentsProviderInterface {
  private payments = new Map<string, PaymentRecord>()
  private payouts = new Map<string, PayoutRecord>()

  async createPaymentIntent(input: CreatePaymentIntentInput): Promise<PaymentIntent> {
    const payment: PaymentRecord = {
      id: randomUUID(),
      status: 'succeeded',
      amountCents: input.amountCents,
      currency: input.currency ?? 'BRL',
      description: input.description,
      metadata: input.metadata,
    }

    this.payments.set(payment.id, payment)
    return payment
  }

  async refundPayment(paymentId: string): Promise<PaymentIntent | null> {
    const payment = this.payments.get(paymentId)
    if (!payment) return null

    const updated: PaymentRecord = { ...payment, status: 'refunded' }
    this.payments.set(paymentId, updated)
    return updated
  }

  async getPaymentStatus(paymentId: string): Promise<PaymentIntent | null> {
    return this.payments.get(paymentId) ?? null
  }

  async createPayout(input: CreatePayoutInput): Promise<Payout> {
    const payout: PayoutRecord = {
      id: randomUUID(),
      status: 'succeeded',
      amountCents: input.amountCents,
      destination: input.destination,
      metadata: input.metadata,
    }

    this.payouts.set(payout.id, payout)
    return payout
  }

  async getPayoutStatus(payoutId: string): Promise<Payout | null> {
    return this.payouts.get(payoutId) ?? null
  }
}
