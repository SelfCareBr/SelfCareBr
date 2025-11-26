import { HandlebarsTemplateProvider, TemplateProviderInterface } from '.'

export function makeTemplateProvider(): TemplateProviderInterface {
  return new HandlebarsTemplateProvider()
}
