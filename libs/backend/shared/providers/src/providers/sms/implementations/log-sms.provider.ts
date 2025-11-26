import { appConfig, appConfigTypes } from '@backend/shared/config'

import {
  SendLargeSmsPayload,
  SendSmsPayload,
  SmsProviderInterface,
} from '../sms-provider.interface'

export class LogSmsProvider implements SmsProviderInterface {
  async sendLargeSms(payload: SendLargeSmsPayload): Promise<void> {
    if (appConfig.node.env !== appConfigTypes.node.TEST) {
      // eslint-disable-next-line no-console
      console.log(payload)
    }
  }

  async sendSms(payload: SendSmsPayload): Promise<void> {
    if (appConfig.node.env !== appConfigTypes.node.TEST) {
      // eslint-disable-next-line no-console
      console.log(payload)
    }
  }

  async checkStatus(): Promise<boolean> {
    return true
  }
}
