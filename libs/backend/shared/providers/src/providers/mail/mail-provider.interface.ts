import { Template } from '@backend/shared/contracts'

export interface MailAddress {
  name?: string
  email: string
}

export interface MailMessage {
  to: MailAddress
  template?: Template
  customCode?: string
}

export interface SendMailProps {
  message: MailMessage
  meta?: Record<string, unknown>
}

export interface MailProviderInterface {
  sendEmail(props: SendMailProps): Promise<void>
  checkStatus(): Promise<boolean>
}
