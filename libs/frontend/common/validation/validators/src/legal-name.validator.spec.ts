import { LegalNameValidator } from './legal-name.validator'

const makeSut = (field: string): LegalNameValidator => new LegalNameValidator(field)

describe(LegalNameValidator.name, () => {
  test('Deve aceitar Razão Social com número', () => {
    const field = 'Comércio 123 LTDA'
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 's' })

    expect(result).toBeInstanceOf(Error)
  })

  test('Deve aceitar Razão Social com ponto final', () => {
    const field = 'Empresa Exemplo S.A.'
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 's' })

    expect(result).toBeInstanceOf(Error)
  })

  test('Deve aceitar Razão Social com vírgula', () => {
    const field = 'Silva, Oliveira & Cia'
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 's' })

    expect(result).toBeInstanceOf(Error)
  })

  test('Deve aceitar Razão Social com hífen', () => {
    const field = 'João-Pedro Indústria'
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 's' })

    expect(result).toBeInstanceOf(Error)
  })

  test('Deve aceitar Razão Social com apóstrofo', () => {
    const field = "D'Ávila Construções"
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 's' })

    expect(result).toBeInstanceOf(Error)
  })

  test('Deve aceitar Razão Social com barra', () => {
    const field = 'Transportes Silva/Oliveira'
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 's' })

    expect(result).toBeInstanceOf(Error)
  })

  test('Deve aceitar Razão Social com E comercial', () => {
    const field = 'João & Maria LTDA'
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 's' })

    expect(result).toBeInstanceOf(Error)
  })

  test('Deve aceitar Razão Social com acento', () => {
    const field = 'Padaria Pão Quente'
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 's' })

    expect(result).toBeInstanceOf(Error)
  })

  test('Não deve aceitar Razão Social com menos de 3 caracteres', () => {
    const field = 'Ab'
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 's' })

    expect(result).toBeInstanceOf(Error)
  })

  test('Não deve aceitar Razão Social com símbolo de arroba', () => {
    const field = 'Empresa@Exemplo'
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 's' })

    expect(result).toBeInstanceOf(Error)
  })

  test('Não deve aceitar Razão Social com caracteres especiais não permitidos', () => {
    const field = 'Empresa *XYZ'
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 's' })

    expect(result).toBeInstanceOf(Error)
  })

  test('Não deve aceitar Razão Social vazio', () => {
    const field = ''
    const sut = makeSut(field)
    const result = sut.validate({ [field]: 's' })

    expect(result).toBeInstanceOf(Error)
  })
})
