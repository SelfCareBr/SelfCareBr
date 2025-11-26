import { isDescriptionValid } from './description.validator'

describe('Description Validator', () => {
  test('deve aceitar uma descrição válida', () => {
    const description = 'Esta é uma descrição válida com mais de dez caracteres'
    expect(isDescriptionValid(description)).toBeTruthy()
  })

  test('deve aceitar uma descrição com exatamente 10 caracteres', () => {
    const description = '1234567890'
    expect(isDescriptionValid(description)).toBeTruthy()
  })

  test('deve aceitar uma descrição com exatamente 1000 caracteres', () => {
    const description = 'a'.repeat(1000)
    expect(isDescriptionValid(description)).toBeTruthy()
  })

  test('não deve aceitar uma descrição com menos de 10 caracteres', () => {
    const description = 'Curta'
    expect(isDescriptionValid(description)).toBeFalsy()
  })

  test('não deve aceitar uma descrição com mais de 1000 caracteres', () => {
    const description = 'a'.repeat(1001)
    expect(isDescriptionValid(description)).toBeFalsy()
  })

  test('não deve aceitar uma descrição vazia', () => {
    const description = ''
    expect(isDescriptionValid(description)).toBeFalsy()
  })

  test('não deve aceitar uma descrição com apenas espaços', () => {
    const description = '   '
    expect(isDescriptionValid(description)).toBeFalsy()
  })

  test('não deve aceitar uma descrição com apenas tabs', () => {
    const description = '\t\t\t'
    expect(isDescriptionValid(description)).toBeFalsy()
  })

  test('não deve aceitar uma descrição com apenas quebras de linha', () => {
    const description = '\n\n\n'
    expect(isDescriptionValid(description)).toBeFalsy()
  })

  test('deve aceitar uma descrição com caracteres especiais', () => {
    const description = 'Descrição com @#$%^&*()_+-=[]{}|;:,.<>?'
    expect(isDescriptionValid(description)).toBeTruthy()
  })

  test('deve aceitar uma descrição com números', () => {
    const description = 'Descrição com números 1234567890'
    expect(isDescriptionValid(description)).toBeTruthy()
  })

  test('deve aceitar uma descrição com acentos', () => {
    const description = 'Descrição com acentos: áéíóúâêîôûãõç'
    expect(isDescriptionValid(description)).toBeTruthy()
  })
})
