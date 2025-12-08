/* eslint-disable no-console */

import { NodeEnvTypes } from './node.config'

export enum MailTypes {
  TWILIO = 'TWILIO',
  LOG = 'LOG',
}
const isJest = Boolean(process.env.JEST_WORKER_ID)

if (process.env.NODE_ENV !== NodeEnvTypes.TEST && !isJest) {
  if (!process.env.MAIL_DRIVER) {
    console.error('MAIL_DRIVER not defined in .env')
  } else if (!Object.values(MailTypes)?.includes(process.env.MAIL_DRIVER as MailTypes)) {
    console.error("MAIL_DRIVER isn't valid")
  }

  if (
    process.env.MAIL_DRIVER === MailTypes.TWILIO &&
    (!process.env.TWILIO_ACCOUNT_SID ||
      !process.env.TWILIO_SERVICE_SID ||
      !process.env.TWILIO_AUTH_TOKEN)
  ) {
    console.error(
      'TWILIO_ACCOUNT_SID, TWILIO_SERVICE_SID and TWILIO_AUTH_TOKEN must be defined in .env'
    )
  }
}

export const mailConfig = {
  driver: process.env.MAIL_DRIVER ?? MailTypes.LOG,
  mailtrap: {
    host: 'smtp.mailtrap.io',
    port: 2525,
    auth: {
      user: process.env.MAILTRAP_USER ?? '',
      pass: process.env.MAILTRAP_PASS ?? '',
    },
  },
  sendGrid: {
    key: process.env.SENDGRID_API_KEY ?? '',
  },
  twilio: {
    accountSid: process.env.TWILIO_ACCOUNT_SID ?? '',
    serviceSid: process.env.TWILIO_SERVICE_SID ?? '',
    token: process.env.TWILIO_AUTH_TOKEN ?? '',
  },
}
