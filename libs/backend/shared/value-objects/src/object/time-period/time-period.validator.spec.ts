import { isTimePeriodValid } from './time-period.validator'

const INVALID_CHARS = [
  '<',
  '>',
  '!',
  '@',
  '#',
  '$',
  '%',
  'ˆ',
  '&',
  '*',
  '(',
  ')',
  '?',
  '/',
  '|',
  ';',
  '"',
  '{',
  '}',
  '˜',
  ',',
  '[',
  ']',
  '`',
  '\\',
]

describe('TimePeriod Validator', () => {
  test('deve aceitar um timePeriod válido', () => {
    const timePeriod = { start: '10:20', end: '15:50' }
    expect(isTimePeriodValid(timePeriod)).toBeTruthy()
  })

  test('deve recusar se o tipo das propriedades for inválido', () => {
    const timePeriod = { start: '10:20', end: 2 }
    expect(isTimePeriodValid(timePeriod as any)).toBeFalsy()
  })

  test('deve recusar se o objeto tiver mais ou menos do que duas propriedades', () => {
    const timePeriodExtra = { start: '10:20', end: '15:50', other: 4 }
    const timePeriodMissing = { start: '10:20' }
    expect(isTimePeriodValid(timePeriodExtra as any)).toBeFalsy()
    expect(isTimePeriodValid(timePeriodMissing as any)).toBeFalsy()
  })

  test('deve recusar se o horário de start for inválido', () => {
    const timePeriod = { start: '10', end: '15:50' }
    expect(isTimePeriodValid(timePeriod)).toBeFalsy()
  })

  test('deve recusar se o horário de end for inválido', () => {
    const timePeriod = { start: '10:20', end: '15' }
    expect(isTimePeriodValid(timePeriod)).toBeFalsy()
  })

  test('deve recusar se o horário de start tiver espaçamentos inválidos', () => {
    const timePeriod = { start: ' invalid ', end: '15:50' }
    expect(isTimePeriodValid(timePeriod)).toBeFalsy()
  })

  test('deve recusar se os horários tiverem formato inválido (ex: curtos demais)', () => {
    const timePeriod = { start: '9:1', end: '15:50' }
    expect(isTimePeriodValid(timePeriod)).toBeFalsy()
  })

  test('deve recusar se os horários tiverem formato inválido (ex: longos demais)', () => {
    const timePeriod = { start: '009:01', end: '15:50' }
    expect(isTimePeriodValid(timePeriod)).toBeFalsy()
  })

  test('deve recusar se o horário de start for igual ou maior que end', () => {
    expect(isTimePeriodValid({ start: '10:00', end: '10:00' })).toBeFalsy()
    expect(isTimePeriodValid({ start: '18:00', end: '12:00' })).toBeFalsy()
  })

  test.each(INVALID_CHARS)('deve recusar horários com caracteres especiais: %s', (char) => {
    const timePeriod = { start: `09:0${char}`, end: '15:50' }
    expect(isTimePeriodValid(timePeriod)).toBeFalsy()
  })
})
