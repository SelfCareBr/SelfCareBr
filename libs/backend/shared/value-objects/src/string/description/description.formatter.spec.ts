import { descriptionFormatter } from './description.formatter'

describe('Description Formatter', () => {
  test('deve remover espaços no início e fim', () => {
    const formatted = descriptionFormatter('  descrição com espaços  ')
    expect(formatted).toEqual('descrição com espaços')
  })

  test('deve remover espaços extras entre palavras', () => {
    const formatted = descriptionFormatter('descrição   com    espaços    extras')
    expect(formatted).toEqual('descrição com espaços extras')
  })

  test('deve manter uma descrição sem espaços extras', () => {
    const formatted = descriptionFormatter('descrição normal')
    expect(formatted).toEqual('descrição normal')
  })

  test('deve remover tabs', () => {
    const formatted = descriptionFormatter('\tdescrição\tcom\ttabs\t')
    expect(formatted).toEqual('descrição com tabs')
  })

  test('deve remover quebras de linha', () => {
    const formatted = descriptionFormatter('\ndescrição\ncom\nquebras\nde\nlinha\n')
    expect(formatted).toEqual('descrição com quebras de linha')
  })

  test('deve lidar com string vazia', () => {
    const formatted = descriptionFormatter('')
    expect(formatted).toEqual('')
  })

  test('deve lidar com string apenas com espaços', () => {
    const formatted = descriptionFormatter('   ')
    expect(formatted).toEqual('')
  })

  test('deve preservar caracteres especiais', () => {
    const formatted = descriptionFormatter('  descrição @#$%^&*()  ')
    expect(formatted).toEqual('descrição @#$%^&*()')
  })

  test('deve preservar números', () => {
    const formatted = descriptionFormatter('  descrição 123 com números 456  ')
    expect(formatted).toEqual('descrição 123 com números 456')
  })

  test('deve preservar acentos', () => {
    const formatted = descriptionFormatter('  descrição com áéíóúâêîôûãõç  ')
    expect(formatted).toEqual('descrição com áéíóúâêîôûãõç')
  })
})
