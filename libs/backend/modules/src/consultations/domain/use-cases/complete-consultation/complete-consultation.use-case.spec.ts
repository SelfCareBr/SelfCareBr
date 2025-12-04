import {
  ConsultationActionNotAllowedError,
  ConsultationStatusInvalidError,
  NotFoundError,
} from '@backend/shared/errors'
import { ConsultationStatusTypes, Uuid } from '@backend/shared/value-objects'

import { ConsultationsRepositoryInterface, createFakeConsultation } from '../../..'
import { InMemoryConsultationsRepository } from '../../../infra/database/in-memory'
import {
  CompleteConsultationUseCase,
  CompleteConsultationUseCaseOutput,
} from './complete-consultation.use-case'

describe('Use Case - CompleteConsultation', () => {
  let consultationsRepository: ConsultationsRepositoryInterface
  let useCase: CompleteConsultationUseCase

  beforeEach(() => {
    consultationsRepository = new InMemoryConsultationsRepository()
    useCase = new CompleteConsultationUseCase(consultationsRepository)
  })

  test('deve completar consulta quando psicólogo é participante', async () => {
    const consultation = createFakeConsultation()
    await consultationsRepository.save(consultation)

    const result = await useCase.execute({
      actorId: Uuid.create(consultation.psychologistId).value as Uuid,
      consultationId: consultation.id,
    })

    expect(result.isRight()).toBe(true)
    const success = result.value as CompleteConsultationUseCaseOutput.Success
    expect(success.consultation.status).toBe(ConsultationStatusTypes.COMPLETED)
  })

  test('deve falhar se consulta não existe', async () => {
    const result = await useCase.execute({
      actorId: Uuid.create('00000000-0000-0000-0000-000000000002').value as Uuid,
      consultationId: Uuid.create('00000000-0000-0000-0000-000000000010').value as Uuid,
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(NotFoundError)
  })

  test('deve falhar se actor não é psicólogo da consulta', async () => {
    const consultation = createFakeConsultation()
    await consultationsRepository.save(consultation)

    const result = await useCase.execute({
      actorId: Uuid.create('00000000-0000-0000-0000-000000000999').value as Uuid,
      consultationId: consultation.id,
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ConsultationActionNotAllowedError)
  })

  test('deve falhar se status não permite finalizar', async () => {
    const consultation = createFakeConsultation({ status: ConsultationStatusTypes.CANCELED })
    await consultationsRepository.save(consultation)

    const result = await useCase.execute({
      actorId: Uuid.create(consultation.psychologistId).value as Uuid,
      consultationId: consultation.id,
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ConsultationStatusInvalidError)
  })
})
