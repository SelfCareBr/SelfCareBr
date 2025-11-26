import fs from 'fs'
import Handlebars from 'handlebars'

import { TemplateInput, TemplateProviderInterface } from '../template-provider.interface'

export class HandlebarsTemplateProvider implements TemplateProviderInterface {
  async generate({ templateFilePath, cssFilePath, data }: TemplateInput): Promise<string> {
    const template = await fs.promises.readFile(templateFilePath.value, { encoding: 'utf8' })
    const css = await fs.promises.readFile(cssFilePath.value, { encoding: 'utf8' })
    const result = Handlebars.compile(template)
    return result({ css, ...data })
  }
}
