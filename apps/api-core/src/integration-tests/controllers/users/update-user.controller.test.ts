import {
  UsersRepositoryInterface,
  PrismaUsersRepository,
  createAuthenticatedFakeUser,
  createFakeUser,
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

describe('Controller - UpdateUser', () => {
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
    const userToUpdate = createFakeUser()
    await saveUserWithWallet({
      user: userToUpdate,
      usersRepository,
      walletsRepository,
    })
    const unique = createFakeUser()
    const uniqueEmail = `valid+${Date.now()}${Math.random().toString(36).slice(2, 8)}@mail.com`

    const response = await request(app)
      .put(`${appConfig.api.baseUrl}/users/${userToUpdate.id.value}`)
      .set('x-access-token', validAccessToken)
      .set('Content-Type', 'multipart/form-data')
      .attach('avatarFile', `${appConfig.storage.folders.tmpFolder}/sample-image.jpeg`)
      .field({
        name: 'John Doe',
        cpf: unique.cpf,
        phone: unique.phone,
        email: uniqueEmail,
      })

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const userToUpdate = createFakeUser()
    const unique = createFakeUser()
    const uniqueEmail = `valid+${Date.now()}${Math.random().toString(36).slice(2, 8)}@mail.com`

    const response = await request(app)
      .put(`${appConfig.api.baseUrl}/users/${userToUpdate.id.value}`)
      .set('x-access-token', validAccessToken)
      .set('Content-Type', 'multipart/form-data')
      .attach('avatarFile', `${appConfig.storage.folders.tmpFolder}/sample-image.jpeg`)
      .field({
        name: 'John Doe',
        cpf: unique.cpf,
        phone: unique.phone,
        email: uniqueEmail,
      })

    expect(response.statusCode).toBe(400)
    expect(response.body.error.name).toEqual('NotFoundError')
  })

  test('Deve obter erro se não estiver autenticado', async () => {
    const userToUpdate = createFakeUser()
    await saveUserWithWallet({
      user: userToUpdate,
      usersRepository,
      walletsRepository,
    })

    const response = await request(app)
      .put(`${appConfig.api.baseUrl}/users/${userToUpdate.id.value}`)

      .set('Content-Type', 'multipart/form-data')
      .attach('avatarFile', `${appConfig.storage.folders.tmpFolder}/sample-image.jpeg`)
      .field({
        name: 'John Doe',
        cpf: '58137250085',
        phone: '5537988888888',
        email: 'valid@mail.com',
      })

    expect(response.statusCode).toBe(401)
    expect(response.body.error.name).toEqual('AccessTokenRequiredError')
  })
})
