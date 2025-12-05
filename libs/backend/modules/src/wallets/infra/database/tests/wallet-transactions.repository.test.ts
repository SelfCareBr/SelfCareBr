import {
  makeContextProvider,
  prisma,
  PrismaClientManager,
  PrismaTransactionScope,
} from '@backend/shared/database'
import { Currency, Uuid } from '@backend/shared/value-objects'

import {
  WalletTransactionsRepositoryInterface,
  WalletsRepositoryInterface,
} from '../../../domain/contracts'
import {
  createFakeWallet,
  createFakeWalletTransaction,
  WalletTransaction,
} from '../../../domain/entities'
import { InMemoryWalletTransactionsRepository } from '../in-memory/in-memory-wallet-transactions.repository'
import { InMemoryWalletsRepository } from '../in-memory/in-memory-wallets.repository'
import { PrismaWalletTransactionsRepository, PrismaWalletsRepository } from '../prisma/repositories'

const contextProvider = makeContextProvider()
const clientManager = new PrismaClientManager(prisma, contextProvider)
const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

const repositories: {
  transactionsRepository: WalletTransactionsRepositoryInterface
  walletsRepository: WalletsRepositoryInterface
}[] = [
  {
    transactionsRepository: new InMemoryWalletTransactionsRepository(),
    walletsRepository: new InMemoryWalletsRepository(),
  },
  {
    transactionsRepository: new PrismaWalletTransactionsRepository(clientManager, transactionScope),
    walletsRepository: new PrismaWalletsRepository(clientManager, transactionScope),
  },
]

describe.each(repositories)('Repository - WalletTransactions', (repo) => {
  const REPOSITORY_NAME = repo.transactionsRepository.constructor.name
  let transactionsRepository: WalletTransactionsRepositoryInterface = repo.transactionsRepository
  let walletsRepository: WalletsRepositoryInterface = repo.walletsRepository

  async function ensureWallet(id: Uuid) {
    const existing = await walletsRepository.findById(id)
    if (!existing) {
      const wallet = createFakeWallet({ id: id.value })
      await walletsRepository.save(wallet)
    }
  }

  afterEach(async () => {
    if (transactionsRepository.constructor.name === 'PrismaWalletTransactionsRepository') {
      await prisma.walletTransactionModel.deleteMany()
      await prisma.walletModel.deleteMany()
    } else {
      transactionsRepository = new InMemoryWalletTransactionsRepository()
      walletsRepository = new InMemoryWalletsRepository()
    }
  })

  test(`save - com inserção (${REPOSITORY_NAME})`, async () => {
    const sourceWalletId = Uuid.create('11111111-1111-1111-1111-111111111111').value as Uuid
    const destinationWalletId = Uuid.create('22222222-2222-2222-2222-222222222222').value as Uuid
    await ensureWallet(sourceWalletId)
    await ensureWallet(destinationWalletId)

    const transaction = createFakeWalletTransaction({
      sourceWalletId: sourceWalletId.value,
      destinationWalletId: destinationWalletId.value,
    })
    await transactionsRepository.save(transaction)

    const transactionOnDatabase = await transactionsRepository.findById(transaction.id)

    expect(transactionOnDatabase?.toPresentation()).toEqual(transaction.toPresentation())
  })

  test(`save - com atualização (${REPOSITORY_NAME})`, async () => {
    const walletId = Uuid.create('33333333-3333-3333-3333-333333333333').value as Uuid
    await ensureWallet(walletId)

    const transaction = createFakeWalletTransaction({
      sourceWalletId: walletId.value,
      destinationWalletId: walletId.value,
      amount: 1200,
    })
    await transactionsRepository.save(transaction)

    const newAmount = Currency.create(2400).value as Currency
    const updatedTransaction = WalletTransaction.create({
      props: {
        type: transaction.props.type,
        status: transaction.props.status,
        amount: newAmount,
        sourceWalletId: transaction.props.sourceWalletId,
        destinationWalletId: transaction.props.destinationWalletId,
        referenceId: transaction.props.referenceId,
        errorMessage: transaction.props.errorMessage,
      },
      id: transaction.id,
      createdAt: transaction.createdAt,
      updatedAt: transaction.updatedAt,
    })

    await transactionsRepository.save(updatedTransaction)

    const transactionOnDatabase = await transactionsRepository.findById(transaction.id)

    expect(transactionOnDatabase?.amount).toEqual(newAmount.value)
  })

  test(`findManyByWallet (${REPOSITORY_NAME})`, async () => {
    const walletId = Uuid.create('44444444-4444-4444-4444-444444444444').value as Uuid
    const otherWalletId = Uuid.create('55555555-5555-5555-5555-555555555555').value as Uuid
    await ensureWallet(walletId)
    await ensureWallet(otherWalletId)

    const transaction1 = createFakeWalletTransaction({
      sourceWalletId: walletId.value,
      destinationWalletId: otherWalletId.value,
    })
    const transaction2 = createFakeWalletTransaction({
      sourceWalletId: otherWalletId.value,
      destinationWalletId: walletId.value,
    })
    await transactionsRepository.save(transaction1)
    await transactionsRepository.save(transaction2)

    const transactionsOnDatabase = await transactionsRepository.findManyByWallet(walletId)

    expect(transactionsOnDatabase.map((t) => t.toPresentation())).toEqual(
      expect.arrayContaining([transaction1.toPresentation(), transaction2.toPresentation()])
    )
  })
})
