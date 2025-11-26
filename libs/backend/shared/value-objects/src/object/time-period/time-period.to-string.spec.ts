import { timePeriodToString } from './time-period.to-string'

describe('timePeriodToString', () => {
  test('Deve transformar em string no formato de período de tempo com valores válidos', () => {
    const timePeriodExample = {
      start: '07:30',
      end: '23:50',
    }

    const timePeriod = timePeriodToString(timePeriodExample)
    expect(timePeriod).toEqual(`de 07:30 até 23:50`)
  })
})
