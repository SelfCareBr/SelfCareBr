import { FakePaymentsProvider } from './fake-payments.provider'

describe('FakePaymentsProvider', () => {
  it('should create and refund a payment', async () => {
    const provider = new FakePaymentsProvider()

    const payment = await provider.createPaymentIntent({
      amountCents: 10000,
      currency: 'BRL',
      description: 'Consulta',
    })

    expect(payment.status).toBe('succeeded')

    const refunded = await provider.refundPayment(payment.id)
    expect(refunded?.status).toBe('refunded')
  })

  it('should create a payout', async () => {
    const provider = new FakePaymentsProvider()

    const payout = await provider.createPayout({
      amountCents: 5000,
      destination: { type: 'pix', value: 'email@pix.com' },
    })

    expect(payout.status).toBe('succeeded')
    expect(payout.destination.type).toBe('pix')
  })
})
