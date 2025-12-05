import {
  UsersRepositoryInterface,
  PrismaUsersRepository,
  createAuthenticatedFakeUser,
  PrismaWalletsRepository,
} from '@backend/modules'
import { appConfig } from '@backend/shared/config'
import {
  ContextProviderInterface,
  PrismaClientManager,
  PrismaTransactionScope,
  TransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'
import { cleanTmpHelper } from '@backend/shared/helpers'
import request from 'supertest'

import { app } from '../../../http/app'
import { saveUserWithWallet } from '../../helpers/persist-entities-with-wallet'

describe('Controller - ListUsers', () => {
  let contextProvider: ContextProviderInterface
  let clientManager: PrismaClientManager
  let transactionScope: TransactionScope
  let validAccessToken: string
  let usersRepository: UsersRepositoryInterface
  let walletsRepository: PrismaWalletsRepository

  beforeAll(async () => {
    contextProvider = makeContextProvider()
    clientManager = new PrismaClientManager(prisma, contextProvider)
    transactionScope = new PrismaTransactionScope(prisma, contextProvider)

    usersRepository = new PrismaUsersRepository(clientManager, transactionScope)
    walletsRepository = new PrismaWalletsRepository(clientManager, transactionScope)

    const { user, accessToken } = createAuthenticatedFakeUser()
    await saveUserWithWallet({
      user,
      usersRepository,
      walletsRepository,
    })

    validAccessToken = accessToken
  })

  afterEach(() => {
    cleanTmpHelper()
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const createResponse = await request(app)
      .get(`${appConfig.api.baseUrl}/users`)
      .set('x-access-token', validAccessToken)

    expect(createResponse.statusCode).toBe(200)
  })

  test('Deve obter erro se não estiver autenticado', async () => {
    const createResponse = await request(app).get(`${appConfig.api.baseUrl}/users`)

    expect(createResponse.statusCode).toBe(401)
    expect(createResponse.body.error.name).toEqual('AccessTokenRequiredError')
  })
})
