import { appConfig, appConfigTypes } from '@backend/shared/config'

import { MailProviderInterface, SendMailProps } from '../mail-provider.interface'

export class LogMailProvider implements MailProviderInterface {
  async sendEmail({ message, meta }: SendMailProps): Promise<void> {
    if (appConfig.node.env !== appConfigTypes.node.TEST) {
      // eslint-disable-next-line no-console
      console.log({
        message: {
          subject: message.template?.subject,
          body: message.template?.body,
        },
        recipient: message.to.email,
        meta,
      })
    }
  }

  async checkStatus(): Promise<boolean> {
    return true
  }
}
