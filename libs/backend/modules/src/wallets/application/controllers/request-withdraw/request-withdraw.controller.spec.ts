import { HttpRequest } from '@backend/shared/application'
import { FakeQueueProvider } from '@backend/shared/providers'
import { ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import { createFakePsychologist } from '../../../../psychologists/domain/entities'
import { InMemoryPsychologistsRepository } from '../../../../psychologists/infra/database/in-memory'
import { createFakeUser } from '../../../../users/domain/entities'
import { InMemoryUsersRepository } from '../../../../users/infra/database/in-memory'
import { createFakeWallet } from '../../../../wallets/domain/entities'
import { InMemoryWalletsRepository } from '../../../../wallets/infra/database/in-memory'
import { InMemoryWalletTransactionsRepository } from '../../../../wallets/infra/database/in-memory/in-memory-wallet-transactions.repository'
import { RequestWithdrawUseCase } from '../../../domain/use-cases/request-withdraw/request-withdraw.use-case'
import { RequestWithdrawController } from './request-withdraw.controller'

describe('Controller - RequestWithdraw', () => {
  it('should create withdraw transaction for user', async () => {
    const { controller, user } = makeSut('user')

    const httpRequest: HttpRequest = {
      user: { id: user.id },
      body: { amount: 150 },
    }

    const response = await controller.handle(httpRequest)

    expect(response.statusCode).toBe(200)
  })

  it('should return 422 when amount is invalid', async () => {
    const { controller, user } = makeSut('user')

    const httpRequest: HttpRequest = {
      user: { id: user.id },
      body: { amount: 'invalid' },
    }

    const response = await controller.handle(httpRequest)

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  function makeSut(actorType: 'user' | 'psychologist') {
    const usersRepository = new InMemoryUsersRepository()
    const psychologistsRepository = new InMemoryPsychologistsRepository()
    const walletsRepository = new InMemoryWalletsRepository()
    const walletTransactionsRepository = new InMemoryWalletTransactionsRepository()
    const queueProvider = new FakeQueueProvider()

    let user = createFakeUser()
    if (actorType === 'psychologist') {
      const psychologist = createFakePsychologist()
      psychologistsRepository.save(psychologist)
      user = createFakeUser()
    }

    walletsRepository.save(createFakeWallet({ id: user.walletId, balance: 500 }))
    usersRepository.save(user)

    const useCase = new RequestWithdrawUseCase(
      usersRepository,
      psychologistsRepository,
      walletsRepository,
      walletTransactionsRepository,
      queueProvider
    )

    const controller = new RequestWithdrawController(useCase, actorType)

    return { controller, user }
  }
})
