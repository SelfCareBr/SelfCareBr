import { NotFoundError } from '@backend/shared/errors'
import { Uuid, ValueObjectValueInvalidError } from '@backend/shared/value-objects'

import { InMemoryConsultationsRepository } from '../../../../consultations/infra/database/in-memory'
import { InMemoryPsychologistsRepository, createFakePsychologist } from '../../../../psychologists'
import { InMemoryUsersRepository, createFakeUser } from '../../../../users'
import { createFakeWallet, createFakeWalletTransaction } from '../../../domain/entities'
import {
  InMemoryWalletTransactionsRepository,
  InMemoryWalletsRepository,
} from '../../../infra/database'
import { GetWalletUseCase, GetWalletUseCaseOutput } from '../../../domain/use-cases'
import { GetWalletController } from './get-wallet.controller'

describe('Controller - GetWallet', () => {
  let usersRepository: InMemoryUsersRepository
  let psychologistsRepository: InMemoryPsychologistsRepository
  let walletsRepository: InMemoryWalletsRepository
  let walletTransactionsRepository: InMemoryWalletTransactionsRepository
  let consultationsRepository: InMemoryConsultationsRepository

  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()
    psychologistsRepository = new InMemoryPsychologistsRepository()
    walletsRepository = new InMemoryWalletsRepository()
    walletTransactionsRepository = new InMemoryWalletTransactionsRepository()
    consultationsRepository = new InMemoryConsultationsRepository()
  })

  function makeController(actorType: 'user' | 'psychologist') {
    const useCase = new GetWalletUseCase(
      usersRepository,
      psychologistsRepository,
      walletsRepository,
      walletTransactionsRepository,
      consultationsRepository
    )
    return new GetWalletController(useCase, actorType)
  }

  test('deve retornar carteira do usuário', async () => {
    const controller = makeController('user')
    const user = createFakeUser()
    await usersRepository.save(user)
    await walletsRepository.save(createFakeWallet({ id: user.walletId, balance: 2000 }))
    walletTransactionsRepository.items.push(
      createFakeWalletTransaction({
        sourceWalletId: user.walletId,
        destinationWalletId: 'another-wallet',
        amount: 500,
      })
    )

    const response = await controller.handle({
      user: { id: Uuid.create(user.id.value).value as Uuid },
    })

    expect(response.statusCode).toBe(200)
    if (response.statusCode === 200) {
      const data = response.data as GetWalletUseCaseOutput.Success
      expect(data.wallet.balance).toBe(2000)
      expect(data.wallet.transactions).toHaveLength(1)
    }
  })

  test('deve retornar erro para id inválido', async () => {
    const controller = makeController('user')
    const response = await controller.handle({
      user: { id: Uuid.create('invalid').value as Uuid },
    })

    expect(response.statusCode).toBe(422)
    expect(response.data).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('deve retornar erro se carteira não encontrada', async () => {
    const controller = makeController('psychologist')
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const response = await controller.handle({
      user: { id: Uuid.create(psychologist.id.value).value as Uuid },
    })

    expect(response.statusCode).toBe(400)
    expect(response.data).toBeInstanceOf(NotFoundError)
  })
})
