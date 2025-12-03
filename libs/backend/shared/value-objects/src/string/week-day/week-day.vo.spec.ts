import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { WeekDay, WeekDayTypes } from './week-day.vo'

describe('Value Object - WeekDay', () => {
  it('deve aceitar um dia da semana válido', () => {
    const weekDayOrError = WeekDay.create(WeekDayTypes.WEDNESDAY)

    expect(weekDayOrError.isRight()).toBeTruthy()
    expect(weekDayOrError.value).toBeInstanceOf(WeekDay)
    expect((weekDayOrError.value as WeekDay).value).toEqual('wednesday')
  })

  it('deve formatar o valor para minúsculas e sem espaços', () => {
    const weekDayOrError = WeekDay.create('  Sunday ')
    const weekDay = weekDayOrError.value as WeekDay

    expect(weekDay.value).toEqual('sunday')
  })

  it('deve rejeitar valor inválido', () => {
    const weekDayOrError = WeekDay.create('invalid-day')

    expect(weekDayOrError.isLeft()).toBeTruthy()
    expect(weekDayOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
