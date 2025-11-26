import { appConfig } from '@backend/shared/config'
import { Template } from '@backend/shared/contracts'
import { TemplateProviderInterface } from '@backend/shared/providers'
import { FilePath } from '@backend/shared/value-objects'
import * as path from 'node:path'

type UserEmailVerifyTemplateInput = {
  templateProvider: TemplateProviderInterface
  userConfirmationCode: string
  emailRecipient: string
}

export class UserEmailVerifyTemplate extends Template {
  private constructor(body: string, subject: string) {
    super(body, subject)
  }

  public static async create(
    input: UserEmailVerifyTemplateInput
  ): Promise<UserEmailVerifyTemplate> {
    const templateProvider = input.templateProvider

    const templateFilePath = FilePath.create(
      path.resolve(appConfig.template.handlebars.folder, 'user-email-verify', 'template.hbs')
    ).value as FilePath
    const cssFilePath = FilePath.create(
      path.resolve(appConfig.template.handlebars.folder, 'user-email-verify', 'template.css')
    ).value as FilePath

    const body = await templateProvider.generate({
      templateFilePath: templateFilePath,
      cssFilePath: cssFilePath,
      data: {
        confirmationCode: input.userConfirmationCode,
        email: input.emailRecipient,
      },
    })

    const subject = '[SelfCare] Seu código de verificação!'

    return new UserEmailVerifyTemplate(body, subject)
  }
}
