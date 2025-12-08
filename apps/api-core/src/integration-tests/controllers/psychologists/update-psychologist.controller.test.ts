import {
  PsychologistsRepositoryInterface,
  PrismaPsychologistsRepository,
  createAuthenticatedFakePsychologist,
  createFakePsychologist,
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
import { savePsychologistWithWallet } from '../../helpers/persist-entities-with-wallet'

describe('Controller - UpdatePsychologist', () => {
  let contextProvider: ContextProviderInterface
  let clientManager: PrismaClientManager
  let transactionScope: TransactionScope
  let validAccessToken: string
  let psychologistsRepository: PsychologistsRepositoryInterface
  let walletsRepository: PrismaWalletsRepository

  beforeAll(async () => {
    contextProvider = makeContextProvider()
    clientManager = new PrismaClientManager(prisma, contextProvider)
    transactionScope = new PrismaTransactionScope(prisma, contextProvider)

    psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)
    walletsRepository = new PrismaWalletsRepository(clientManager, transactionScope)

    const { psychologist, accessToken } = createAuthenticatedFakePsychologist()
    await savePsychologistWithWallet({
      psychologist,
      psychologistsRepository,
      walletsRepository,
    })

    validAccessToken = accessToken
  })

  afterEach(() => {
    cleanTmpHelper()
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const psychologistToUpdate = createFakePsychologist()
    await savePsychologistWithWallet({
      psychologist: psychologistToUpdate,
      psychologistsRepository,
      walletsRepository,
    })
    const unique = createFakePsychologist()
    const uniqueEmail = `valid+${Date.now()}${Math.random().toString(36).slice(2, 8)}@mail.com`

    const response = await request(app)
      .put(`${appConfig.api.baseUrl}/psychologists/${psychologistToUpdate.id.value}`)
      .set('x-access-token', validAccessToken)
      .set('Content-Type', 'multipart/form-data')
      .attach('avatarFile', `${appConfig.storage.folders.tmpFolder}/sample-image.jpeg`)
      .field({
        name: 'John Doe',
        crp: unique.crp,
        phone: unique.phone,
        email: uniqueEmail,
        pricePerSession: unique.pricePerSession,
        specialtiesInput: unique.specialties,
      })

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const psychologistToUpdate = createFakePsychologist()
    const unique = createFakePsychologist()
    const uniqueEmail = `valid+${Date.now()}${Math.random().toString(36).slice(2, 8)}@mail.com`

    const response = await request(app)
      .put(`${appConfig.api.baseUrl}/psychologists/${psychologistToUpdate.id.value}`)
      .set('x-access-token', validAccessToken)
      .set('Content-Type', 'multipart/form-data')
      .attach('avatarFile', `${appConfig.storage.folders.tmpFolder}/sample-image.jpeg`)
      .field({
        name: 'John Doe',
        crp: unique.crp,
        phone: unique.phone,
        email: uniqueEmail,
        pricePerSession: unique.pricePerSession,
        specialtiesInput: unique.specialties,
      })

    expect(response.statusCode).toBe(400)
    expect(response.body.error.name).toEqual('NotFoundError')
  })

  test('Deve obter erro se não estiver autenticado', async () => {
    const psychologistToUpdate = createFakePsychologist()
    await savePsychologistWithWallet({
      psychologist: psychologistToUpdate,
      psychologistsRepository,
      walletsRepository,
    })

    const response = await request(app)
      .put(`${appConfig.api.baseUrl}/psychologists/${psychologistToUpdate.id.value}`)

      .set('Content-Type', 'multipart/form-data')
      .attach('avatarFile', `${appConfig.storage.folders.tmpFolder}/sample-image.jpeg`)
      .field({
        name: 'John Doe',
        crp: '58137250085',
        phone: '5537988888888',
        email: 'valid@mail.com',
        pricePerSession: 10000,
        specialtiesInput: [],
      })

    expect(response.statusCode).toBe(401)
    expect(response.body.error.name).toEqual('AccessTokenRequiredError')
  })
})
