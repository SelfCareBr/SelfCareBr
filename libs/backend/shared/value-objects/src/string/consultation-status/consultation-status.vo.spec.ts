import { ConsultationStatus, ConsultationStatusTypes } from './consultation-status.vo'

describe('Value Object - ConsultationStatus', () => {
  it('deve criar com status válido', () => {
    const statusOrError = ConsultationStatus.create('scheduled')

    expect(statusOrError.isRight()).toBeTruthy()
    expect((statusOrError.value as ConsultationStatus).value).toEqual(
      ConsultationStatusTypes.SCHEDULED
    )
  })

  it('deve normalizar para minúsculas', () => {
    const statusOrError = ConsultationStatus.create(' Completed ')

    expect(statusOrError.isRight()).toBeTruthy()
    expect((statusOrError.value as ConsultationStatus).value).toEqual(
      ConsultationStatusTypes.COMPLETED
    )
  })

  it('deve rejeitar status inválido', () => {
    const statusOrError = ConsultationStatus.create('invalid')

    expect(statusOrError.isLeft()).toBeTruthy()
  })
})
