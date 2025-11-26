import { isFilePathValid } from './file-path.validator'
const VALID_FILE_PATH = [
  './apps/api-core/src/shared/',
  'apps/api-core/src/shared/',
  'path/to/file.hbs',
  'path/to/file.css',
  '/Users/user/Documents/Github/api-core/apps/api-core/src/shared/application/views/templates/email-verify/template.hbs',
  'home/thiago/Downloads/certificados/EMPREENDIMENTOS PASS_GOURMET INDUSTRIA COMERCIO E SERVICOS LTDA_06138175000146.pfx',
]

const INVALID_FILE_PATH = ['/home/user/documents@file.txt']

describe('FilePath Validator', () => {
  test.each(VALID_FILE_PATH)('Deve aceitar um filePath válido', (filePath) => {
    expect(isFilePathValid(filePath)).toBeTruthy()
  })

  test.each(INVALID_FILE_PATH)('Não deve aceitar um filePath inválido', (filePath) => {
    expect(isFilePathValid(filePath)).toBeFalsy()
  })
})
