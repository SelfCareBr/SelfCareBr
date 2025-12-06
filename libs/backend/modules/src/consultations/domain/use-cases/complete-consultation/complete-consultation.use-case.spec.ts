import {
  ConsultationActionNotAllowedError,
  ConsultationStatusInvalidError,
  NotFoundError,
} from '@backend/shared/errors'
import { FakeQueueProvider } from '@backend/shared/providers'
import { ConsultationStatusTypes, Uuid } from '@backend/shared/value-objects'

import { ConsultationsRepositoryInterface, createFakeConsultation } from '../../..'
import { createFakePsychologist } from '../../../../psychologists/domain/entities'
import { InMemoryPsychologistsRepository } from '../../../../psychologists/infra/database/in-memory'
import { createFakeWallet } from '../../../../wallets/domain/entities'
import { InMemoryWalletsRepository } from '../../../../wallets/infra/database/in-memory'
import { InMemoryWalletTransactionsRepository } from '../../../../wallets/infra/database/in-memory/in-memory-wallet-transactions.repository'
import { InMemoryConsultationsRepository } from '../../../infra/database/in-memory'
import {
  CompleteConsultationUseCase,
  CompleteConsultationUseCaseOutput,
} from './complete-consultation.use-case'

describe('Use Case - CompleteConsultation', () => {
  let consultationsRepository: ConsultationsRepositoryInterface
  let psychologistsRepository: InMemoryPsychologistsRepository
  let walletsRepository: InMemoryWalletsRepository
  let walletTransactionsRepository: InMemoryWalletTransactionsRepository
  let queueProvider: FakeQueueProvider
  let useCase: CompleteConsultationUseCase

  beforeEach(() => {
    consultationsRepository = new InMemoryConsultationsRepository()
    psychologistsRepository = new InMemoryPsychologistsRepository()
    walletsRepository = new InMemoryWalletsRepository()
    walletTransactionsRepository = new InMemoryWalletTransactionsRepository()
    queueProvider = new FakeQueueProvider()
    useCase = new CompleteConsultationUseCase(
      consultationsRepository,
      psychologistsRepository,
      walletsRepository,
      walletTransactionsRepository,
      queueProvider
    )
  })

  test('deve completar consulta quando psicólogo é participante', async () => {
    const psychologist = createFakePsychologist({ pricePerSession: 1000 })
    const consultation = createFakeConsultation({
      psychologistId: psychologist.id.value,
      status: ConsultationStatusTypes.SCHEDULED,
    })
    psychologistsRepository.save(psychologist)
    walletsRepository.save(createFakeWallet({ id: psychologist.walletId }))
    walletsRepository.save(createFakeWallet({ id: '11111111-1111-1111-1111-111111111111' }))
    await consultationsRepository.save(consultation)

    const result = await useCase.execute({
      actorId: Uuid.create(consultation.psychologistId).value as Uuid,
      consultationId: consultation.id,
    })

    expect(result.isRight()).toBe(true)
    const success = result.value as CompleteConsultationUseCaseOutput.Success
    expect(success.consultation.status).toBe(ConsultationStatusTypes.COMPLETED)
    expect(walletTransactionsRepository.items).toHaveLength(1)
    expect(walletTransactionsRepository.items[0].type).toBe('transfer')
    expect(walletTransactionsRepository.items[0].amount).toBe(990) // 1% fee default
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
