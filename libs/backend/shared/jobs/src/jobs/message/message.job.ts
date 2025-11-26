import { Job, JobQueue } from '@backend/shared/contracts'
import {
  MailProviderInterface,
  SmsProviderInterface,
  TemplateProviderInterface,
} from '@backend/shared/providers'
import { UserEmailVerifyTemplate } from '@backend/shared/views'

export type MessageJobInput = {
  smsProvider: SmsProviderInterface
  mailProvider: MailProviderInterface
  templateProvider: TemplateProviderInterface
}

export enum MessageJobType {
  SMS = 'Sms',
  MAIL = 'Mail',
}

type GetEmailTemplateInput = {
  userConfirmationCode: string
  emailRecipient: string
}

export class MessageJob extends Job {
  private smsProvider: SmsProviderInterface
  private mailProvider: MailProviderInterface
  private templateProvider: TemplateProviderInterface

  private constructor(
    smsProvider: SmsProviderInterface,
    mailProvider: MailProviderInterface,
    templateProvider: TemplateProviderInterface
  ) {
    super(JobQueue.Message)
    this.smsProvider = smsProvider
    this.mailProvider = mailProvider
    this.templateProvider = templateProvider
  }

  static create(input: MessageJobInput) {
    return new MessageJob(input.smsProvider, input.mailProvider, input.templateProvider)
  }

  async handle({ data }: any): Promise<void> {
    switch (data.type) {
      case MessageJobType.SMS:
        await this.smsProvider.sendSms({
          to: `+${data.to}`,
          customCode: data.customCode,
        })
        break

      case MessageJobType.MAIL:
        {
          const template = await this.getMailTemplate({
            emailRecipient: data.to,
            userConfirmationCode: data.customCode,
          })

          await this.mailProvider.sendEmail({
            message: {
              to: { email: data.to },
              template,
              customCode: data.customCode,
            },
          })
        }
        break
    }
  }

  private async getMailTemplate({ userConfirmationCode, emailRecipient }: GetEmailTemplateInput) {
    const template = await UserEmailVerifyTemplate.create({
      templateProvider: this.templateProvider,
      userConfirmationCode,
      emailRecipient,
    })

    return template
  }
}
