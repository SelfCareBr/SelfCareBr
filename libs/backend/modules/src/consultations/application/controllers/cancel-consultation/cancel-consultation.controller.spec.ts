import { ConsultationActionNotAllowedError, NotFoundError } from '@backend/shared/errors'
import { FakeQueueProvider } from '@backend/shared/providers'
import {
  ConsultationStatusTypes,
  Uuid,
  ValueObjectValueInvalidError,
} from '@backend/shared/value-objects'

import { createFakePsychologist } from '../../../../psychologists/domain/entities'
import { InMemoryPsychologistsRepository } from '../../../../psychologists/infra/database/in-memory'
import { createFakeUser } from '../../../../users/domain/entities'
import { InMemoryUsersRepository } from '../../../../users/infra/database/in-memory'
import { createFakeWallet } from '../../../../wallets/domain/entities'
import { InMemoryWalletsRepository } from '../../../../wallets/infra/database/in-memory'
import { InMemoryWalletTransactionsRepository } from '../../../../wallets/infra/database/in-memory/in-memory-wallet-transactions.repository'
import { ConsultationsRepositoryInterface } from '../../../domain/contracts/database/repositories'
import { createFakeConsultation } from '../../../domain/entities'
import { CancelConsultationUseCase } from '../../../domain/use-cases/cancel-consultation'
import { InMemoryConsultationsRepository } from '../../../infra/database/in-memory'
import { CancelConsultationController } from './cancel-consultation.controller'

describe('Controller - CancelConsultation', () => {
  let consultationsRepository: ConsultationsRepositoryInterface
  let psychologistsRepository: InMemoryPsychologistsRepository
  let usersRepository: InMemoryUsersRepository
  let walletsRepository: InMemoryWalletsRepository
  let walletTransactionsRepository: InMemoryWalletTransactionsRepository
  let queueProvider: FakeQueueProvider
  let controller: CancelConsultationController

  beforeEach(() => {
    consultationsRepository = new InMemoryConsultationsRepository()
    psychologistsRepository = new InMemoryPsychologistsRepository()
    usersRepository = new InMemoryUsersRepository()
    walletsRepository = new InMemoryWalletsRepository()
    walletTransactionsRepository = new InMemoryWalletTransactionsRepository()
    queueProvider = new FakeQueueProvider()

    const useCase = new CancelConsultationUseCase(
      consultationsRepository,
      psychologistsRepository,
      usersRepository,
      walletsRepository,
      walletTransactionsRepository,
      queueProvider
    )
    controller = new CancelConsultationController(useCase)
  })

  test('deve cancelar consulta com sucesso', async () => {
    const psychologist = createFakePsychologist({ pricePerSession: 400 })
    const user = createFakeUser()
    const consultation = createFakeConsultation({
      psychologistId: psychologist.id.value,
      userId: user.id.value,
      status: ConsultationStatusTypes.SCHEDULED,
    })
    await psychologistsRepository.save(psychologist)
    await usersRepository.save(user)
    await walletsRepository.save(createFakeWallet({ id: user.walletId }))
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
