import {
  User,
  PrismaUserConfirmationCodes,
  PrismaUsersRepository,
  createFakeUser,
  createFakeUserConfirmationCode,
  UserConfirmationCodesRepositoryInterface,
  PrismaWalletsRepository,
} from '@backend/modules'
import { appConfig } from '@backend/shared/config'
import {
  prisma,
  PrismaClientManager,
  PrismaTransactionScope,
  ContextProviderInterface,
  makeContextProvider,
  TransactionScope,
} from '@backend/shared/database'
import request from 'supertest'

import { app } from '../../../http/app'
import { saveUserWithWallet } from '../../helpers/persist-entities-with-wallet'

describe('Controller - AuthenticateUser', () => {
  let contextProvider: ContextProviderInterface
  let clientManager: PrismaClientManager
  let transactionScope: TransactionScope
  let usersRepository: PrismaUsersRepository
  let confirmationCodesRepository: UserConfirmationCodesRepositoryInterface
  let walletsRepository: PrismaWalletsRepository
  let user: User
  let confirmationCode: string

  beforeAll(async () => {
    contextProvider = makeContextProvider()
    clientManager = new PrismaClientManager(prisma, contextProvider)
    transactionScope = new PrismaTransactionScope(prisma, contextProvider)

    usersRepository = new PrismaUsersRepository(clientManager, transactionScope)
    confirmationCodesRepository = new PrismaUserConfirmationCodes()
    walletsRepository = new PrismaWalletsRepository(clientManager, transactionScope)

    user = createFakeUser()
    await saveUserWithWallet({
      user,
      usersRepository,
      walletsRepository,
    })

    const userConfirmationCode = createFakeUserConfirmationCode({ phone: user.phone })
    await confirmationCodesRepository.create(userConfirmationCode)

    confirmationCode = userConfirmationCode.confirmationCode
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const response = await request(app).post(`${appConfig.api.baseUrl}/users/confirm-signin`).send({
      cpf: user.cpf,
      confirmationCode,
    })

    expect(response.status).toBe(200)
    expect(response.body.success).toHaveProperty('accessToken')
    expect(response.body.success).toHaveProperty('refreshToken')
    expect(response.body.success).toHaveProperty('user')
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const notOnDatabaseUserCpf = '80941822028'

    const response = await request(app).post(`${appConfig.api.baseUrl}/users/confirm-signin`).send({
      cpf: notOnDatabaseUserCpf,
      confirmationCode,
    })

    expect(response.status).toBe(400)
    expect(response.body.error.name).toEqual('NotFoundError')
  })
})
