import { appConfig } from '@backend/shared/config'
import { Twilio } from 'twilio'

import { MailProviderInterface, SendMailProps } from '../mail-provider.interface'
export class TwilioMailProvider implements MailProviderInterface {
  private client

  constructor() {
    this.client = new Twilio(appConfig.mail.twilio.accountSid, appConfig.mail.twilio.token)
  }

  async sendEmail({ message }: SendMailProps): Promise<void> {
    await this.client.verify.v2.services(appConfig.mail.twilio.serviceSid).verifications.create({
      to: message.to.email,
      channel: 'email',
      customCode: message.customCode,
    })
  }

  async checkStatus(): Promise<boolean> {
    try {
      const account = await this.client.api.v2010.accounts(appConfig.mail.twilio.accountSid).fetch()
      if (account.status === 'active') return true

      return false
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error(error)

      return false
    }
  }
}
