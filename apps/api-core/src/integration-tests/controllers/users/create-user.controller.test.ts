import {
  UsersRepositoryInterface,
  PrismaUsersRepository,
  createAuthenticatedFakeUser,
  createFakeUser,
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

describe('Controller - CreateUser', () => {
  let contextProvider: ContextProviderInterface
  let clientManager: PrismaClientManager
  let transactionScope: TransactionScope
  let validAccessToken: string
  let usersRepository: UsersRepositoryInterface

  beforeAll(async () => {
    contextProvider = makeContextProvider()
    clientManager = new PrismaClientManager(prisma, contextProvider)
    transactionScope = new PrismaTransactionScope(prisma, contextProvider)

    usersRepository = new PrismaUsersRepository(clientManager, transactionScope)

    const { user, accessToken } = createAuthenticatedFakeUser()
    await usersRepository.save(user)

    validAccessToken = accessToken
  })

  afterEach(() => {
    cleanTmpHelper()
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const unique = createFakeUser()
    const uniqueEmail = `valid+${Date.now()}${Math.random().toString(36).slice(2, 8)}@mail.com`
    const createResponse = await request(app)
      .post(`${appConfig.api.baseUrl}/users`)
      .set('x-access-token', validAccessToken)
      .set('Content-Type', 'multipart/form-data')
      .attach('avatarFile', `${appConfig.storage.folders.tmpFolder}/sample-image.jpeg`)
      .field({
        name: 'Name Valid',
        cpf: unique.cpf,
        phone: unique.phone,
        email: uniqueEmail,
      })

    expect(createResponse.statusCode).toBe(201)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const uniqueEmail = `other+${Date.now()}${Math.random().toString(36).slice(2, 8)}@mail.com`
    const user = createFakeUser({
      email: uniqueEmail,
    })
    await usersRepository.save(user)

    const createResponse = await request(app)
      .post(`${appConfig.api.baseUrl}/users`)
      .set('x-access-token', validAccessToken)
      .set('Content-Type', 'multipart/form-data')
      .attach('avatarFile', `${appConfig.storage.folders.tmpFolder}/sample-image.jpeg`)
      .field({
        name: user.name,
        cpf: user.cpf,
        phone: user.phone,
        email: user.email as string,
      })

    expect(createResponse.statusCode).toBe(400)
    expect(createResponse.body.error.name).toEqual('AlreadyExistsError')
  })

  test('Deve obter erro se não estiver autenticado', async () => {
    const unique = createFakeUser()
    const uniqueEmail = `valid+${Date.now()}${Math.random().toString(36).slice(2, 8)}@mail.com`
    const createResponse = await request(app)
      .post(`${appConfig.api.baseUrl}/users`)
      .set('Content-Type', 'multipart/form-data')
      .attach('avatarFile', `${appConfig.storage.folders.tmpFolder}/sample-image.jpeg`)
      .field({
        name: 'Name Valid',
        cpf: unique.cpf,
        phone: unique.phone,
        email: uniqueEmail,
      })

    expect(createResponse.statusCode).toBe(401)
    expect(createResponse.body.error.name).toEqual('AccessTokenRequiredError')
  })
})
