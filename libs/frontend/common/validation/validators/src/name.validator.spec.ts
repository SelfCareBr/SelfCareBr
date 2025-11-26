import { NameValidator } from './name.validator'

const makeSut = (field: string): NameValidator => new NameValidator(field)

const INVALID_CHARS = [
  '<',
  '>',
  '!',
  '@',
  '#',
  '$',
  '%',
  '^',
  '&',
  '*',
  '(',
  ')',
  '?',
  '/',
  '|',
  ':',
  ';',
  '"',
  '{',
  '}',
  '~',
  ',',
  '[',
  ']',
  '`',
  '\\',
]

describe(NameValidator.name, () => {
  test.each(INVALID_CHARS)(
    'deve retornar erro se nome tiver caracteres especiais',
    function (char) {
      const name = `John D${char}h`
      const field = 'name'
      const sut = makeSut(field)
      const result = sut.validate({ [field]: name })

      expect(result).toBeInstanceOf(Error)
    }
  )

  test('deve retornar erro se nome tiver apenas uma letra', () => {
    const field = 'name'
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 's' })

    expect(result).toBeInstanceOf(Error)
  })

  test('deve aceitar nome vazio', () => {
    const field = 'name'
    const sut = makeSut(field)
    const result = sut.validate({ [field]: '' })

    expect(result).toBeNull()
  })

  test('deve aceitar nome com apóstrofo', () => {
    const field = 'name'
    const sut = makeSut(field)
    const result = sut.validate({ [field]: "John D' Oe" })

    expect(result).toBeNull()
  })

  test('deve aceitar nome com hífen', () => {
    const field = 'name'
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 'John - Doe' })

    expect(result).toBeNull()
  })

  test('deve aceitar nome válido', () => {
    const field = 'name'
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 'John' })

    expect(result).toBeNull()
  })
})
