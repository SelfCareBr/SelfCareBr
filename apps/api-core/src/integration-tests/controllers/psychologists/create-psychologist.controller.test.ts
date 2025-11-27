import {
  PsychologistsRepositoryInterface,
  PrismaPsychologistsRepository,
  createAuthenticatedFakePsychologist,
  createFakePsychologist,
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

describe('Controller - CreatePsychologist', () => {
  let contextProvider: ContextProviderInterface
  let clientManager: PrismaClientManager
  let transactionScope: TransactionScope
  let validAccessToken: string
  let psychologistsRepository: PsychologistsRepositoryInterface

  beforeAll(async () => {
    contextProvider = makeContextProvider()
    clientManager = new PrismaClientManager(prisma, contextProvider)
    transactionScope = new PrismaTransactionScope(prisma, contextProvider)

    psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)

    const { psychologist, accessToken } = createAuthenticatedFakePsychologist({ crp: '06/123456' })
    await psychologistsRepository.save(psychologist)

    validAccessToken = accessToken
  })

  afterEach(() => {
    cleanTmpHelper()
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const unique = createFakePsychologist({ crp: '06/123123' })
    const uniqueEmail = `valid+${Date.now()}${Math.random().toString(36).slice(2, 8)}@mail.com`
    const createResponse = await request(app)
      .post(`${appConfig.api.baseUrl}/psychologists`)
      .set('x-access-token', validAccessToken)
      .set('Content-Type', 'multipart/form-data')
      .attach('avatarFile', `${appConfig.storage.folders.tmpFolder}/sample-image.jpeg`)
      .field({
        name: 'Name Valid',
        crp: unique.crp,
        phone: unique.phone,
        email: uniqueEmail,
        pricePerSession: unique.pricePerSession,
        specialtiesInput: unique.specialties,
      })

    expect(createResponse.statusCode).toBe(201)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const uniqueEmail = `other+${Date.now()}${Math.random().toString(36).slice(2, 8)}@mail.com`
    const psychologist = createFakePsychologist({
      email: uniqueEmail,
    })
    await psychologistsRepository.save(psychologist)

    const createResponse = await request(app)
      .post(`${appConfig.api.baseUrl}/psychologists`)
      .set('x-access-token', validAccessToken)
      .set('Content-Type', 'multipart/form-data')
      .attach('avatarFile', `${appConfig.storage.folders.tmpFolder}/sample-image.jpeg`)
      .field({
        name: psychologist.name,
        crp: psychologist.crp,
        phone: psychologist.phone,
        email: psychologist.email as string,
        pricePerSession: psychologist.pricePerSession,
        specialtiesInput: psychologist.specialties,
      })

    expect(createResponse.statusCode).toBe(400)
    expect(createResponse.body.error.name).toEqual('AlreadyExistsError')
  })

  test('Deve obter erro se não estiver autenticado', async () => {
    const unique = createFakePsychologist()
    const uniqueEmail = `valid+${Date.now()}${Math.random().toString(36).slice(2, 8)}@mail.com`
    const createResponse = await request(app)
      .post(`${appConfig.api.baseUrl}/psychologists`)
      .set('Content-Type', 'multipart/form-data')
      .attach('avatarFile', `${appConfig.storage.folders.tmpFolder}/sample-image.jpeg`)
      .field({
        name: 'Name Valid',
        crp: unique.crp,
        phone: unique.phone,
        email: uniqueEmail,
        pricePerSession: unique.pricePerSession,
        specialtiesInput: unique.specialties,
      })

    expect(createResponse.statusCode).toBe(401)
    expect(createResponse.body.error.name).toEqual('AccessTokenRequiredError')
  })
})
