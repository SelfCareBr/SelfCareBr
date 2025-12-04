import { ConsultationActionNotAllowedError, NotFoundError } from '@backend/shared/errors'
import { Uuid, ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import { ConsultationsRepositoryInterface } from '../../../domain/contracts/database/repositories/consultations-repository.interface'
import { createFakeConsultation } from '../../../domain/entities/consultation.entity.fake'
import { CancelConsultationUseCase } from '../../../domain/use-cases/cancel-consultation'
import { InMemoryConsultationsRepository } from '../../../infra/database/in-memory'
import { CancelConsultationController } from './cancel-consultation.controller'

describe('Controller - CancelConsultation', () => {
  let consultationsRepository: ConsultationsRepositoryInterface
  let controller: CancelConsultationController

  beforeEach(() => {
    consultationsRepository = new InMemoryConsultationsRepository()
    const useCase = new CancelConsultationUseCase(consultationsRepository)
    controller = new CancelConsultationController(useCase)
  })

  test('deve cancelar consulta com sucesso', async () => {
    const consultation = createFakeConsultation()
    await consultationsRepository.save(consultation)

    const response = await controller.handle({
      params: { consultationId: consultation.id.value },
      user: { id: Uuid.create(consultation.userId).value as Uuid },
    })

    expect(response.statusCode).toBe(200)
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
      params: { consultationId: '00000000-0000-0000-0000-000000000999' },
      user: { id: Uuid.create('00000000-0000-0000-0000-000000000001').value as Uuid },
    })

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(NotFoundError)
  })

  test('deve retornar erro se actor não é participante', async () => {
    const consultation = createFakeConsultation()
    await consultationsRepository.save(consultation)

    const response = await controller.handle({
      params: { consultationId: consultation.id.value },
      user: { id: Uuid.create('00000000-0000-0000-0000-000000000888').value as Uuid },
    })

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(ConsultationActionNotAllowedError)
  })
})
