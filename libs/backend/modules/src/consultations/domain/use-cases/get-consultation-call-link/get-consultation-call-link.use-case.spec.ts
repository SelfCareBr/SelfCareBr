import {
  ConsultationActionNotAllowedError,
  ConsultationStatusInvalidError,
  NotFoundError,
} from '@backend/shared/errors'
import { ConsultationStatusTypes, Uuid } from '@backend/shared/value-objects'

import { InMemoryConsultationsRepository } from '../../../infra/database/in-memory'
import { createFakeConsultation } from '../../entities'
import {
  GetConsultationCallLinkUseCase,
  GetConsultationCallLinkUseCaseOutput,
} from './get-consultation-call-link.use-case'

describe('UseCase - GetConsultationCallLink', () => {
  let consultationsRepository: InMemoryConsultationsRepository
  let useCase: GetConsultationCallLinkUseCase

  beforeEach(() => {
    consultationsRepository = new InMemoryConsultationsRepository()
    useCase = new GetConsultationCallLinkUseCase(consultationsRepository)
  })

  test('deve gerar link do Jitsi para participante da consulta', async () => {
    const scheduledAtSoon = new Date(Date.now() + 10 * 60 * 1000)
    const consultation = createFakeConsultation({
      id: '00000000-0000-0000-0000-000000000123',
      status: ConsultationStatusTypes.SCHEDULED,
      scheduledAt: scheduledAtSoon,
    })
    await consultationsRepository.save(consultation)

    const result = await useCase.execute({
      consultationId: consultation.id,
      actorId: Uuid.create(consultation.userId).value as Uuid,
    })

    expect(result.isRight()).toBe(true)
    const success = result.value as GetConsultationCallLinkUseCaseOutput.Success
    expect(success.meetingUrl).toContain('https://meet.jit.si')
    expect(success.roomName).toContain('selfcare')
    expect(success.meetingUrl).toContain('0000000000000000000000000123')
  })

  test('deve falhar se ator não é participante', async () => {
    const consultation = createFakeConsultation()
    await consultationsRepository.save(consultation)

    const result = await useCase.execute({
      consultationId: consultation.id,
      actorId: Uuid.create('99999999-9999-9999-9999-999999999999').value as Uuid,
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ConsultationActionNotAllowedError)
  })

  test('deve falhar se consulta não está agendada', async () => {
    const consultation = createFakeConsultation({
      status: ConsultationStatusTypes.COMPLETED,
    })
    await consultationsRepository.save(consultation)

    const result = await useCase.execute({
      consultationId: consultation.id,
      actorId: Uuid.create(consultation.userId).value as Uuid,
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ConsultationStatusInvalidError)
  })

  test('deve falhar se consulta não existe', async () => {
    const result = await useCase.execute({
      consultationId: Uuid.create('00000000-0000-0000-0000-000000001111').value as Uuid,
      actorId: Uuid.create('00000000-0000-0000-0000-000000002222').value as Uuid,
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(NotFoundError)
  })
})
