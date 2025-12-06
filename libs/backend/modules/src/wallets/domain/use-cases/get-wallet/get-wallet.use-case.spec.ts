import { ListOfEntities, NotFoundError } from '@backend/shared/errors'
import { Uuid } from '@backend/shared/value-objects'

import { InMemoryConsultationsRepository } from '../../../../consultations/infra/database/in-memory'
import { InMemoryPsychologistsRepository, createFakePsychologist } from '../../../../psychologists'
import { InMemoryUsersRepository, createFakeUser } from '../../../../users'
import { createFakeWallet, createFakeWalletTransaction } from '../../entities'
import {
  InMemoryWalletTransactionsRepository,
  InMemoryWalletsRepository,
} from '../../../infra/database/in-memory'
import { GetWalletUseCase } from './get-wallet.use-case'

describe('UseCase - GetWallet', () => {
  let usersRepository: InMemoryUsersRepository
  let psychologistsRepository: InMemoryPsychologistsRepository
  let walletsRepository: InMemoryWalletsRepository
  let walletTransactionsRepository: InMemoryWalletTransactionsRepository
  let consultationsRepository: InMemoryConsultationsRepository
  let useCase: GetWalletUseCase

  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()
    psychologistsRepository = new InMemoryPsychologistsRepository()
    walletsRepository = new InMemoryWalletsRepository()
    walletTransactionsRepository = new InMemoryWalletTransactionsRepository()
    consultationsRepository = new InMemoryConsultationsRepository()

    useCase = new GetWalletUseCase(
      usersRepository,
      psychologistsRepository,
      walletsRepository,
      walletTransactionsRepository,
      consultationsRepository
    )
  })

  test('deve retornar carteira e transações para usuário', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)
    await walletsRepository.save(createFakeWallet({ id: user.walletId, balance: 1200 }))

    walletTransactionsRepository.items.push(
      createFakeWalletTransaction({
        sourceWalletId: user.walletId,
        destinationWalletId: 'another-wallet',
        amount: 500,
      })
    )

    const result = await useCase.execute({
      actorId: user.id,
      actorType: 'user',
    })

    expect(result.isRight()).toBe(true)
    if (result.isRight()) {
      expect(result.value.wallet.balance).toBe(1200)
      expect(result.value.wallet.transactions).toHaveLength(1)
      expect(result.value.wallet.transactions[0].direction).toBe('out')
    }
  })

  test('deve retornar erro se ator não encontrado', async () => {
    const result = await useCase.execute({
      actorId: Uuid.create('00000000-0000-0000-0000-000000000111').value as Uuid,
      actorType: 'user',
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(NotFoundError)
    expect(result.value).toBeInstanceOf(NotFoundError)
  })
})
