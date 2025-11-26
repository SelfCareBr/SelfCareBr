import { FilePath } from '@backend/shared/value-objects'

export interface TemplateInput {
  templateFilePath: FilePath
  cssFilePath: FilePath
  data: { [key: string]: any }
}

export interface TemplateProviderInterface {
  generate(input: TemplateInput): Promise<string>
}
