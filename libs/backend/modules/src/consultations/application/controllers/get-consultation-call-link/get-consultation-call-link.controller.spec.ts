import {
  ConsultationActionNotAllowedError,
  ConsultationStatusInvalidError,
  NotFoundError,
} from '@backend/shared/errors'
import {
  ConsultationStatusTypes,
  Uuid,
  ValueObjectValueInvalidError,
} from '@backend/shared/value-objects'

import { ConsultationsRepositoryInterface, createFakeConsultation } from '../../../domain'
import {
  GetConsultationCallLinkUseCase,
  GetConsultationCallLinkUseCaseOutput,
} from '../../../domain/use-cases/get-consultation-call-link'
import { InMemoryConsultationsRepository } from '../../../infra/database/in-memory'
import { GetConsultationCallLinkController } from './get-consultation-call-link.controller'

describe('Controller - GetConsultationCallLink', () => {
  let consultationsRepository: ConsultationsRepositoryInterface
  let controller: GetConsultationCallLinkController

  beforeEach(() => {
    consultationsRepository = new InMemoryConsultationsRepository()
    const useCase = new GetConsultationCallLinkUseCase(consultationsRepository)
    controller = new GetConsultationCallLinkController(useCase)
  })

  test('deve retornar link para participante da consulta', async () => {
    const scheduledAtSoon = new Date(Date.now() + 10 * 60 * 1000)
    const consultation = createFakeConsultation({
      id: '00000000-0000-0000-0000-000000000555',
      status: ConsultationStatusTypes.SCHEDULED,
      scheduledAt: scheduledAtSoon,
    })
    await consultationsRepository.save(consultation)

    const response = await controller.handle({
      params: { consultationId: consultation.id.value },
      user: { id: Uuid.create(consultation.userId).value as Uuid },
    })

    expect(response.statusCode).toBe(200)
    if (response.statusCode === 200) {
      const data = response.data as GetConsultationCallLinkUseCaseOutput.Success
      expect(data.meetingUrl).toContain('0000000000000000000000000555')
    }
  })

  test('deve retornar erro ao receber id inválido', async () => {
    const response = await controller.handle({
      params: { consultationId: 'invalid' },
      user: { id: Uuid.create('00000000-0000-0000-0000-000000000001').value as Uuid },
    })

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('deve retornar erro se consulta não existe', async () => {
    const response = await controller.handle({
      params: { consultationId: '00000000-0000-0000-0000-000000000777' },
      user: { id: Uuid.create('00000000-0000-0000-0000-000000000001').value as Uuid },
    })

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(NotFoundError)
  })

  test('deve retornar erro se ator não é participante', async () => {
    const consultation = createFakeConsultation()
    await consultationsRepository.save(consultation)

    const response = await controller.handle({
      params: { consultationId: consultation.id.value },
      user: { id: Uuid.create('00000000-0000-0000-0000-000000000999').value as Uuid },
    })

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(ConsultationActionNotAllowedError)
  })

  test('deve retornar erro se consulta não está agendada', async () => {
    const consultation = createFakeConsultation({
      status: ConsultationStatusTypes.CANCELED,
    })
    await consultationsRepository.save(consultation)

    const response = await controller.handle({
      params: { consultationId: consultation.id.value },
      user: { id: Uuid.create(consultation.userId).value as Uuid },
    })

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(ConsultationStatusInvalidError)
  })
})
