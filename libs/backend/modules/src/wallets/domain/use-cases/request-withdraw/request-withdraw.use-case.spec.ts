import { NotFoundError } from '@backend/shared/errors'
import { FakeQueueProvider } from '@backend/shared/providers'
import { Uuid, ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import { createFakePsychologist } from '../../../../psychologists/domain/entities'
import { InMemoryPsychologistsRepository } from '../../../../psychologists/infra/database/in-memory'
import { createFakeUser } from '../../../../users/domain/entities'
import { InMemoryUsersRepository } from '../../../../users/infra/database/in-memory'
import { InMemoryWalletsRepository } from '../../../infra/database/in-memory'
import { InMemoryWalletTransactionsRepository } from '../../../infra/database/in-memory/in-memory-wallet-transactions.repository'
import { createFakeWallet } from '../../entities'
import { RequestWithdrawUseCase } from './request-withdraw.use-case'

describe('UseCase - RequestWithdrawUseCase', () => {
  let usersRepository: InMemoryUsersRepository
  let psychologistsRepository: InMemoryPsychologistsRepository
  let walletsRepository: InMemoryWalletsRepository
  let walletTransactionsRepository: InMemoryWalletTransactionsRepository
  let queueProvider: FakeQueueProvider
  let useCase: RequestWithdrawUseCase

  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()
    psychologistsRepository = new InMemoryPsychologistsRepository()
    walletsRepository = new InMemoryWalletsRepository()
    walletTransactionsRepository = new InMemoryWalletTransactionsRepository()
    queueProvider = new FakeQueueProvider()
    useCase = new RequestWithdrawUseCase(
      usersRepository,
      psychologistsRepository,
      walletsRepository,
      walletTransactionsRepository,
      queueProvider
    )
  })

  test('deve criar transação de saque para paciente', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)
    await walletsRepository.save(createFakeWallet({ id: user.walletId, balance: 800 }))

    const result = await useCase.execute({
      actorId: user.id,
      actorType: 'user',
      amount: 300,
    })

    expect(result.isRight()).toBeTruthy()
    expect(walletTransactionsRepository.items).toHaveLength(1)
    expect(walletTransactionsRepository.items[0].type).toBe('withdraw')
    expect(walletTransactionsRepository.items[0].amount).toBe(300)
    expect(walletTransactionsRepository.items[0].sourceWalletId).toBe(user.walletId)
    expect(queueProvider.jobs).toHaveLength(1)
  })

  test('deve criar transação de saque para psicólogo', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)
    await walletsRepository.save(createFakeWallet({ id: psychologist.walletId, balance: 500 }))

    const result = await useCase.execute({
      actorId: psychologist.id,
      actorType: 'psychologist',
      amount: 200,
    })

    expect(result.isRight()).toBeTruthy()
    expect(walletTransactionsRepository.items[0].sourceWalletId).toBe(psychologist.walletId)
  })

  test('deve falhar se entidade não existe', async () => {
    const result = await useCase.execute({
      actorId: Uuid.create('00000000-0000-0000-0000-000000000111').value as Uuid,
      actorType: 'user',
      amount: 100,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(NotFoundError)
  })

  test('deve falhar se valor é inválido', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)
    await walletsRepository.save(createFakeWallet({ id: user.walletId, balance: 800 }))

    const result = await useCase.execute({
      actorId: user.id,
      actorType: 'user',
      amount: 0,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })
})
