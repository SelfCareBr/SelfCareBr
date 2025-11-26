import { appConfig, appConfigTypes } from '@backend/shared/config'

import { LogMailProvider, MailProviderInterface } from '.'
import { TwilioMailProvider } from './implementations/twilio-mail.provider'

export function makeMailProvider(): MailProviderInterface {
  if (appConfig.node.env === appConfigTypes.node.TEST) {
    return new LogMailProvider()
  } else {
    if (appConfig.mail.driver === appConfigTypes.mail.LOG) {
      return new LogMailProvider()
    } else if (appConfig.mail.driver === appConfigTypes.mail.TWILIO) {
      return new TwilioMailProvider()
    }
  }

  // eslint-disable-next-line no-console
  console.log('Erro ao montar MailProvider')
  process.exit()
}
