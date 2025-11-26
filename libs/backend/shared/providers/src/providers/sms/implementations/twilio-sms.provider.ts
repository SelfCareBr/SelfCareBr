import { appConfig } from '@backend/shared/config'
import twilio from 'twilio'

import {
  SendSmsPayload,
  SendLargeSmsPayload,
  SmsProviderInterface,
} from '../sms-provider.interface'

const { Twilio } = twilio

export class TwilioSmsProvider implements SmsProviderInterface {
  private client

  constructor() {
    this.client = new Twilio(appConfig.sms.twilio.accountSid, appConfig.sms.twilio.token)
  }

  async sendLargeSms(payload: SendLargeSmsPayload): Promise<void> {
    await this.client.messages.create({
      body: `${payload.body}`,
      messagingServiceSid: 'MGf5a087c51b6567314404deca6c8bc937',
      to: `+${payload.to}`,
    })
  }

  async sendSms(payload: SendSmsPayload): Promise<void> {
    await this.client.verify.v2.services(appConfig.sms.twilio.serviceSid).verifications.create({
      customCode: payload.customCode,
      to: `+${payload.to}`,
      channel: 'sms',
    })
  }

  async checkStatus(): Promise<boolean> {
    try {
      const account = await this.client.api.v2010.accounts(appConfig.sms.twilio.accountSid).fetch()
      if (account.status === 'active') return true

      return false
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error(error)

      return false
    }
  }
}
