import { WeekDayTypes } from './week-day.vo'
import { isWeekDayValid } from './week-day.validator'

describe('Validator - WeekDay', () => {
  it('deve aceitar um dia da semana válido', () => {
    const isValid = isWeekDayValid(WeekDayTypes.MONDAY)

    expect(isValid).toBeTruthy()
  })

  it('deve aceitar letras maiúsculas ou espaços', () => {
    const isValid = isWeekDayValid('  FRIDAY ')

    expect(isValid).toBeTruthy()
  })

  it('deve rejeitar dia da semana inválido', () => {
    const isValid = isWeekDayValid('holiday')

    expect(isValid).toBeFalsy()
  })

  it('deve rejeitar valores que não são string', () => {
    const isValid = isWeekDayValid(10 as any)

    expect(isValid).toBeFalsy()
  })
})
