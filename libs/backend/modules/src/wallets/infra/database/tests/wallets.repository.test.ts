import {
  makeContextProvider,
  prisma,
  PrismaClientManager,
  PrismaTransactionScope,
} from '@backend/shared/database'
import { Currency } from '@backend/shared/value-objects'

import { createFakeWallet } from '../../../domain'
import { WalletsRepositoryInterface } from '../../../domain/contracts'
import { InMemoryWalletsRepository } from '../in-memory'
import { PrismaWalletsRepository } from '../prisma/repositories'

const contextProvider = makeContextProvider()
const clientManager = new PrismaClientManager(prisma, contextProvider)
const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

const walletsRepositories: WalletsRepositoryInterface[] = []

walletsRepositories.push(new InMemoryWalletsRepository())
walletsRepositories.push(new PrismaWalletsRepository(clientManager, transactionScope))

describe.each(walletsRepositories)('Repository - Wallets', (walletsRepository) => {
  const REPOSITORY_NAME = walletsRepository.constructor.name

  afterEach(async () => {
    if (walletsRepository.constructor.name === 'PrismaWalletsRepository') {
      await prisma.walletModel.deleteMany()
    } else {
      walletsRepository = new InMemoryWalletsRepository()
    }
  })

  test(`save - com inserção (${REPOSITORY_NAME})`, async () => {
    const wallet = createFakeWallet({ balance: 5000 })
    await walletsRepository.save(wallet)

    const walletOnDatabase = await walletsRepository.findById(wallet.id)

    expect(walletOnDatabase?.toPresentation()).toEqual(wallet.toPresentation())
  })

  test(`save - com atualização (${REPOSITORY_NAME})`, async () => {
    const wallet = createFakeWallet({ balance: 1200 })
    await walletsRepository.save(wallet)

    const newBalance = Currency.create(3400).value as Currency
    wallet.updateBalance(newBalance)
    await walletsRepository.save(wallet)

    const walletOnDatabase = await walletsRepository.findById(wallet.id)

    expect(walletOnDatabase?.balance).toEqual(newBalance.value)
  })

  test(`findMany (${REPOSITORY_NAME})`, async () => {
    const wallet1 = createFakeWallet({ balance: 100 })
    const wallet2 = createFakeWallet({ balance: 200 })

    await walletsRepository.save(wallet1)
    await walletsRepository.save(wallet2)

    const walletsOnDatabase = await walletsRepository.findMany()

    expect(walletsOnDatabase.map((wallet) => wallet.toPresentation())).toEqual(
      expect.arrayContaining([wallet1.toPresentation(), wallet2.toPresentation()])
    )
  })
})
