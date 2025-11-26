import { FilePath } from '.'
import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'

const VALID_FILE_PATH =
  './apps/api-core/src/shared/infra/providers/template/templates/email-confirmation/template.hbs'
const INVALID_FILE_PATH = 'inv@lid_name'

describe('Value object - FilePath', () => {
  test('Deve aceitar um filePath válido', () => {
    const filePathOrError = FilePath.create(VALID_FILE_PATH)

    expect(filePathOrError.isRight()).toBeTruthy()
    expect(filePathOrError.value).toBeInstanceOf(FilePath)

    const filePath = filePathOrError.value as FilePath
    expect(filePath.value).toEqual(VALID_FILE_PATH)
  })

  test('Não deve aceitar filePath inválida', () => {
    const filePathOrError = FilePath.create(INVALID_FILE_PATH)

    expect(filePathOrError.isLeft()).toBeTruthy()
    expect(filePathOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve aceitar filePath que não seja uma string', () => {
    const filePathOrError = FilePath.create(123 as any)

    expect(filePathOrError.isLeft()).toBeTruthy()
    expect(filePathOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const filePathOrError = FilePath.create(VALID_FILE_PATH)

    expect(filePathOrError.isRight()).toBeTruthy()
    expect(filePathOrError.value).toBeInstanceOf(FilePath)

    const filePath = filePathOrError.value as FilePath

    expect(filePath.toString()).toEqual(VALID_FILE_PATH)
  })
})
