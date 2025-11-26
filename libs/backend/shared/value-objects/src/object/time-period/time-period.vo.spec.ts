import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { TimePeriod } from './time-period.vo'

const VALID_TIME_PERIOD = { start: '10:20', end: '15:50' }
const INVALID_TIME_PERIOD = { start: 10, end: '15:50' }

describe('Value object - TimePeriod', () => {
  test('Deve aceitar um timePeriod válido', () => {
    const timePeriodOrError = TimePeriod.create(VALID_TIME_PERIOD)

    expect(timePeriodOrError.isRight()).toBeTruthy()
    expect(timePeriodOrError.value).toBeInstanceOf(TimePeriod)

    const timePeriod = timePeriodOrError.value as TimePeriod
    expect(timePeriod.value).toEqual(VALID_TIME_PERIOD)
  })

  it('Não deve aceitar um timePeriod inválido', () => {
    const timePeriodOrError = TimePeriod.create(INVALID_TIME_PERIOD as any)

    expect(timePeriodOrError.isLeft()).toBeTruthy()
    expect(timePeriodOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um time que não seja um object', () => {
    const timePeriodOrError = TimePeriod.create(1210 as any)

    expect(timePeriodOrError.isLeft()).toBeTruthy()
    expect(timePeriodOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const timePeriodOrError = TimePeriod.create(VALID_TIME_PERIOD)

    expect(timePeriodOrError.isRight()).toBeTruthy()
    expect(timePeriodOrError.value).toBeInstanceOf(TimePeriod)

    const timePeriod = timePeriodOrError.value as TimePeriod

    expect(timePeriod.toString()).toEqual('de 10:20 até 15:50')
  })
})
