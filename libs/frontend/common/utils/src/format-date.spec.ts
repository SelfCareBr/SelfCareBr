import { formatDate } from './format-date'

vi.mock('date-fns/format', () => ({
  format: vi.fn().mockReturnValue('any_date'),
}))

vi.mock('date-fns/locale/pt-BR', () => ({
  ptBR: {},
}))

describe(formatDate.name, () => {
  afterAll(() => {
    vi.resetAllMocks()
  })

  test('deve retornar string vazia se for passado valor indefinido', () => {
    const formatted = formatDate(undefined, 'any pattern')

    expect(formatted).toBe('')
  })

  test('deve retornar string vazia se for passado valor de data inválido', () => {
    const formatted = formatDate('invalid', 'any pattern')

    expect(formatted).toBe('')
  })

  test('deve formatar data', () => {
    const formatted = formatDate(new Date(), 'any pattern')

    expect(formatted).toBe('any_date')
  })
})
