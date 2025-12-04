import {
  ConsultationActionNotAllowedError,
  ConsultationStatusInvalidError,
  NotFoundError,
} from '@backend/shared/errors'
import { ConsultationStatusTypes, Uuid } from '@backend/shared/value-objects'

import { ConsultationsRepositoryInterface, createFakeConsultation } from '../../..'
import { InMemoryConsultationsRepository } from '../../../infra/database/in-memory'
import {
  CancelConsultationUseCase,
  CancelConsultationUseCaseOutput,
} from './cancel-consultation.use-case'

describe('Use Case - CancelConsultation', () => {
  let consultationsRepository: ConsultationsRepositoryInterface
  let useCase: CancelConsultationUseCase

  beforeEach(() => {
    consultationsRepository = new InMemoryConsultationsRepository()
    useCase = new CancelConsultationUseCase(consultationsRepository)
  })

  test('deve cancelar consulta quando actor é participante', async () => {
    const consultation = createFakeConsultation()
    await consultationsRepository.save(consultation)

    const result = await useCase.execute({
      actorId: Uuid.create(consultation.userId).value as Uuid,
      consultationId: consultation.id,
    })

    expect(result.isRight()).toBe(true)
    const success = result.value as CancelConsultationUseCaseOutput.Success
    expect(success.consultation.status).toBe(ConsultationStatusTypes.CANCELED)
  })

  test('deve falhar se consulta não existe', async () => {
    const result = await useCase.execute({
      actorId: Uuid.create('00000000-0000-0000-0000-000000000001').value as Uuid,
      consultationId: Uuid.create('00000000-0000-0000-0000-000000000010').value as Uuid,
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(NotFoundError)
  })

  test('deve falhar se actor não é participante', async () => {
    const consultation = createFakeConsultation()
    await consultationsRepository.save(consultation)

    const result = await useCase.execute({
      actorId: Uuid.create('00000000-0000-0000-0000-000000000999').value as Uuid,
      consultationId: consultation.id,
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ConsultationActionNotAllowedError)
  })

  test('deve falhar se status não permite cancelamento', async () => {
    const consultation = createFakeConsultation({
      status: ConsultationStatusTypes.COMPLETED,
      deletedAt: null,
    })
    await consultationsRepository.save(consultation)

    const result = await useCase.execute({
      actorId: Uuid.create(consultation.userId).value as Uuid,
      consultationId: consultation.id,
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ConsultationStatusInvalidError)
  })
})
