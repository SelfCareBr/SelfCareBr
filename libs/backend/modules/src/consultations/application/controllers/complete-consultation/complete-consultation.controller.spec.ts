import { ConsultationActionNotAllowedError, NotFoundError } from '@backend/shared/errors'
import { FakeQueueProvider } from '@backend/shared/providers'
import {
  ConsultationStatusTypes,
  Uuid,
  ValueObjectValueInvalidError,
} from '@backend/shared/value-objects'

import { createFakePsychologist, InMemoryPsychologistsRepository } from '../../../../psychologists'
import { createFakeWallet } from '../../../../wallets/domain'
import {
  InMemoryWalletsRepository,
  InMemoryWalletTransactionsRepository,
} from '../../../../wallets/infra/database'
import { ConsultationsRepositoryInterface } from '../../../domain/contracts/database/repositories'
import { createFakeConsultation } from '../../../domain/entities'
import { CompleteConsultationUseCase } from '../../../domain/use-cases/complete-consultation'
import { InMemoryConsultationsRepository } from '../../../infra/database/in-memory'
import { CompleteConsultationController } from './complete-consultation.controller'

describe('Controller - CompleteConsultation', () => {
  let consultationsRepository: ConsultationsRepositoryInterface
  let psychologistsRepository: InMemoryPsychologistsRepository
  let walletsRepository: InMemoryWalletsRepository
  let walletTransactionsRepository: InMemoryWalletTransactionsRepository
  let queueProvider: FakeQueueProvider
  let controller: CompleteConsultationController

  beforeEach(() => {
    consultationsRepository = new InMemoryConsultationsRepository()
    psychologistsRepository = new InMemoryPsychologistsRepository()
    walletsRepository = new InMemoryWalletsRepository()
    walletTransactionsRepository = new InMemoryWalletTransactionsRepository()
    queueProvider = new FakeQueueProvider()
    const useCase = new CompleteConsultationUseCase(
      consultationsRepository,
      psychologistsRepository,
      walletsRepository,
      walletTransactionsRepository,
      queueProvider
    )
    controller = new CompleteConsultationController(useCase)
  })

  test('deve completar consulta com sucesso', async () => {
    const psychologist = createFakePsychologist({ pricePerSession: 1000 })
    const consultation = createFakeConsultation({
      psychologistId: psychologist.id.value,
      status: ConsultationStatusTypes.SCHEDULED,
    })
    psychologistsRepository.save(psychologist)
    walletsRepository.save(createFakeWallet({ id: psychologist.walletId }))
    walletsRepository.save(createFakeWallet({ id: '11111111-1111-1111-1111-111111111111' }))
    await consultationsRepository.save(consultation)

    const response = await controller.handle({
      params: { consultationId: consultation.id.value },
      user: { id: Uuid.create(consultation.psychologistId).value as Uuid },
    })

    expect(response.statusCode).toBe(200)
  })

  test('deve retornar erro ao receber id inválido', async () => {
    const response = await controller.handle({
      params: { consultationId: 'invalid' },
      user: { id: Uuid.create('00000000-0000-0000-0000-000000000002').value as Uuid },
    })

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('deve retornar erro se consulta não existe', async () => {
    const response = await controller.handle({
      params: { consultationId: '00000000-0000-0000-0000-000000000111' },
      user: { id: Uuid.create('00000000-0000-0000-0000-000000000002').value as Uuid },
    })

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(NotFoundError)
  })

  test('deve retornar erro se não é psicólogo da consulta', async () => {
    const consultation = createFakeConsultation()
    await consultationsRepository.save(consultation)

    const response = await controller.handle({
      params: { consultationId: consultation.id.value },
      user: { id: Uuid.create('00000000-0000-0000-0000-000000000999').value as Uuid },
    })

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(ConsultationActionNotAllowedError)
  })
})
