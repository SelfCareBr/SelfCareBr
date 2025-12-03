import { isTimeValid } from './time.validator'

describe('Validator - Time', () => {
  it('deve aceitar horário válido', () => {
    expect(isTimeValid('09:30')).toBeTruthy()
  })

  it('deve rejeitar horário inválido', () => {
    expect(isTimeValid('25:00')).toBeFalsy()
    expect(isTimeValid('9:3')).toBeFalsy()
    expect(isTimeValid(123 as any)).toBeFalsy()
  })
})
