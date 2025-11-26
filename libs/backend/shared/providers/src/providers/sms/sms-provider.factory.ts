import { appConfig, appConfigTypes } from '@backend/shared/config'

import { LogSmsProvider, SmsProviderInterface, TwilioSmsProvider } from '.'

export function makeSmsProvider(): SmsProviderInterface {
  if (appConfig.node.env === appConfigTypes.node.TEST) {
    return new LogSmsProvider()
  } else {
    if (appConfig.sms.driver === appConfigTypes.sms.TWILIO) {
      return new TwilioSmsProvider()
    } else if (appConfig.sms.driver === appConfigTypes.sms.LOG) {
      return new LogSmsProvider()
    }
  }

  // eslint-disable-next-line no-console
  console.log('Erro ao montar SmsProvider')
  process.exit()
}
