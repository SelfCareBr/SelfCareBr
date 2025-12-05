import {
  User,
  PrismaUsersRepository,
  createFakeUser,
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

describe('Controller - SigninUserAuthenticate', () => {
  let contextProvider: ContextProviderInterface
  let clientManager: PrismaClientManager
  let transactionScope: TransactionScope
  let usersRepository: PrismaUsersRepository
  let walletsRepository: PrismaWalletsRepository
  let user: User

  beforeAll(async () => {
    contextProvider = makeContextProvider()
    clientManager = new PrismaClientManager(prisma, contextProvider)
    transactionScope = new PrismaTransactionScope(prisma, contextProvider)

    usersRepository = new PrismaUsersRepository(clientManager, transactionScope)
    walletsRepository = new PrismaWalletsRepository(clientManager, transactionScope)

    user = createFakeUser()
    await saveUserWithWallet({
      user,
      usersRepository,
      walletsRepository,
    })
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const response = await request(app).post(`${appConfig.api.baseUrl}/users/signin`).send({
      cpf: user.cpf,
      password: 'validpassword1',
    })

    expect(response.status).toBe(200)
    expect(response.body.success).toHaveProperty('id')
    expect(response.body.success).toHaveProperty('phone')
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const notOnDatabaseUserCpf = '88011944045'

    const response = await request(app).post(`${appConfig.api.baseUrl}/users/signin`).send({
      cpf: notOnDatabaseUserCpf,
      password: 'validpassword1',
    })

    expect(response.status).toBe(401)
    expect(response.body.error.name).toEqual('InvalidCredentialsError')
  })
})
