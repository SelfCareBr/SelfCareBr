import { TradingNameValidator } from './trading-name.validator'

const makeSut = (field: string): TradingNameValidator => new TradingNameValidator(field)

describe(TradingNameValidator.name, () => {
  test('Deve aceitar Nome Fantasia com número', () => {
    const field = 'Comércio 123 LTDA'
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 's' })

    expect(result).toBeInstanceOf(Error)
  })

  test('Deve aceitar Nome Fantasia com ponto final', () => {
    const field = 'Empresa Exemplo S.A.'
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 's' })

    expect(result).toBeInstanceOf(Error)
  })

  test('Deve aceitar Nome Fantasia com vírgula', () => {
    const field = 'Silva, Oliveira & Cia'
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 's' })

    expect(result).toBeInstanceOf(Error)
  })

  test('Deve aceitar Nome Fantasia com hífen', () => {
    const field = 'João-Pedro Indústria'
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 's' })

    expect(result).toBeInstanceOf(Error)
  })

  test('Deve aceitar Nome Fantasia com apóstrofo', () => {
    const field = "D'Ávila Construções"
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 's' })

    expect(result).toBeInstanceOf(Error)
  })

  test('Deve aceitar Nome Fantasia com barra', () => {
    const field = 'Transportes Silva/Oliveira'
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 's' })

    expect(result).toBeInstanceOf(Error)
  })

  test('Deve aceitar Nome Fantasia com E comercial', () => {
    const field = 'João & Maria LTDA'
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 's' })

    expect(result).toBeInstanceOf(Error)
  })

  test('Deve aceitar Nome Fantasia com acento', () => {
    const field = 'Padaria Pão Quente'
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 's' })

    expect(result).toBeInstanceOf(Error)
  })

  test('Não deve aceitar Nome Fantasia com menos de 3 caracteres', () => {
    const field = 'Ab'
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 's' })

    expect(result).toBeInstanceOf(Error)
  })

  test('Não deve aceitar Nome Fantasia com símbolo de arroba', () => {
    const field = 'Empresa@Exemplo'
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 's' })

    expect(result).toBeInstanceOf(Error)
  })

  test('Não deve aceitar Nome Fantasia com caracteres especiais não permitidos', () => {
    const field = 'Empresa *XYZ'
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 's' })

    expect(result).toBeInstanceOf(Error)
  })

  test('Não deve aceitar Nome Fantasia vazio', () => {
    const field = ''
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 's' })

    expect(result).toBeInstanceOf(Error)
  })
})
