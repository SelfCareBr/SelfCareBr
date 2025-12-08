import { isConsultationStatusValid } from './consultation-status.validator'

describe('Validator - ConsultationStatus', () => {
  it('deve validar valores aceitos', () => {
    expect(isConsultationStatusValid('awaiting_payment')).toBeTruthy()
    expect(isConsultationStatusValid('scheduled')).toBeTruthy()
    expect(isConsultationStatusValid(' completed ')).toBeTruthy()
    expect(isConsultationStatusValid('CANCELED')).toBeTruthy()
  })

  it('deve rejeitar valores inválidos', () => {
    expect(isConsultationStatusValid('invalid')).toBeFalsy()
    expect(isConsultationStatusValid('')).toBeFalsy()
    expect(isConsultationStatusValid(null as any)).toBeFalsy()
  })
})
