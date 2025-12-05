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
import { createFakeUser } from '../../../../users/domain/entities'
import { InMemoryUsersRepository } from '../../../../users/infra/database/in-memory'
import { createFakeWallet } from '../../../../wallets/domain/entities'
import { InMemoryWalletsRepository } from '../../../../wallets/infra/database/in-memory'
import { InMemoryWalletTransactionsRepository } from '../../../../wallets/infra/database/in-memory/in-memory-wallet-transactions.repository'
import { InMemoryConsultationsRepository } from '../../../infra/database/in-memory'
import {
  CancelConsultationUseCase,
  CancelConsultationUseCaseOutput,
} from './cancel-consultation.use-case'

describe('Use Case - CancelConsultation', () => {
  let consultationsRepository: ConsultationsRepositoryInterface
  let psychologistsRepository: InMemoryPsychologistsRepository
  let usersRepository: InMemoryUsersRepository
  let walletsRepository: InMemoryWalletsRepository
  let walletTransactionsRepository: InMemoryWalletTransactionsRepository
  let queueProvider: FakeQueueProvider
  let useCase: CancelConsultationUseCase

  beforeEach(() => {
    consultationsRepository = new InMemoryConsultationsRepository()
    psychologistsRepository = new InMemoryPsychologistsRepository()
    usersRepository = new InMemoryUsersRepository()
    walletsRepository = new InMemoryWalletsRepository()
    walletTransactionsRepository = new InMemoryWalletTransactionsRepository()
    queueProvider = new FakeQueueProvider()
    useCase = new CancelConsultationUseCase(
      consultationsRepository,
      psychologistsRepository,
      usersRepository,
      walletsRepository,
      walletTransactionsRepository,
      queueProvider
    )
  })

  test('deve cancelar consulta quando actor é participante', async () => {
    const psychologist = createFakePsychologist({ pricePerSession: 500 })
    const user = createFakeUser()
    const consultation = createFakeConsultation({
      userId: user.id.value,
      psychologistId: psychologist.id.value,
      status: ConsultationStatusTypes.SCHEDULED,
    })
    await psychologistsRepository.save(psychologist)
    await usersRepository.save(user)
    await walletsRepository.save(createFakeWallet({ id: user.walletId, balance: 0 }))
    await consultationsRepository.save(consultation)

    const result = await useCase.execute({
      actorId: Uuid.create(consultation.userId).value as Uuid,
      consultationId: consultation.id,
    })

    expect(result.isRight()).toBe(true)
    const success = result.value as CancelConsultationUseCaseOutput.Success
    expect(success.consultation.status).toBe(ConsultationStatusTypes.CANCELED)
    expect(walletTransactionsRepository.items).toHaveLength(1)
    expect(walletTransactionsRepository.items[0].type).toBe('transfer')
    expect(walletTransactionsRepository.items[0].amount).toBe(500)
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
