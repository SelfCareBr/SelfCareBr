export type SendSmsPayload = {
  to: string
  customCode: string
}

export type SendLargeSmsPayload = {
  to: string
  body: string
}

export interface SmsProviderInterface {
  sendLargeSms(payload: SendLargeSmsPayload): Promise<void>
  sendSms(payload: SendSmsPayload): Promise<void>
  checkStatus(): Promise<boolean>
}
