/* eslint-disable no-console */

import { NodeEnvTypes } from './node.config'

export enum SmsTypes {
  TWILIO = 'TWILIO',
  LOG = 'LOG',
}

if (process.env.NODE_ENV !== NodeEnvTypes.TEST) {
  if (!process.env.SMS_DRIVER) {
    console.error('SMS_DRIVER must be defined in .env')
  } else if (!Object.values(SmsTypes).includes(process.env.SMS_DRIVER as SmsTypes)) {
    console.error("SMS_DRIVER isn't valid")
  }
  if (
    process.env.SMS_DRIVER === SmsTypes.TWILIO &&
    (!process.env.TWILIO_ACCOUNT_SID ||
      !process.env.TWILIO_SERVICE_SID ||
      !process.env.TWILIO_AUTH_TOKEN ||
      !process.env.TWILIO_FROM_PHONE)
  ) {
    console.error(
      'TWILIO_ACCOUNT_SID, TWILIO_SERVICE_SID, TWILIO_AUTH_TOKEN and TWILIO_FROM_PHONE must be defined in .env'
    )
  }
}

export const smsConfig = {
  driver: process.env.SMS_DRIVER ?? SmsTypes.LOG,
  twilio: {
    accountSid: process.env.TWILIO_ACCOUNT_SID ?? '',
    serviceSid: process.env.TWILIO_SERVICE_SID ?? '',
    token: process.env.TWILIO_AUTH_TOKEN ?? '',
    from: process.env.TWILIO_FROM_PHONE ?? '',
  },
}
