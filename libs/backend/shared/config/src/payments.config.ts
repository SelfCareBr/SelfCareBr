export enum PaymentsDriverTypes {
  FAKE = 'fake',
}

export const paymentsConfig = {
  driver: (process.env.PAYMENTS_DRIVER as PaymentsDriverTypes) ?? PaymentsDriverTypes.FAKE,
}
