import {
  PsychologistsRepositoryInterface,
  PrismaPsychologistsRepository,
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

describe('Controller - SignupPsychologist', () => {
  let contextProvider: ContextProviderInterface
  let clientManager: PrismaClientManager
  let transactionScope: TransactionScope
  let psychologistsRepository: PsychologistsRepositoryInterface
  let walletsRepository: PrismaWalletsRepository

  beforeAll(async () => {
    contextProvider = makeContextProvider()
    clientManager = new PrismaClientManager(prisma, contextProvider)
    transactionScope = new PrismaTransactionScope(prisma, contextProvider)

    psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)
    walletsRepository = new PrismaWalletsRepository(clientManager, transactionScope)
  })

  afterEach(() => {
    cleanTmpHelper()
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const unique = createFakePsychologist()
    const uniqueEmail =
      unique.email ?? `valid+${Date.now()}${Math.random().toString(36).slice(2, 8)}@mail.com`

    const createResponse = await request(app)
      .post(`${appConfig.api.baseUrl}/psychologists`)
      .set('Content-Type', 'multipart/form-data')
      .attach('avatarFile', `${appConfig.storage.folders.tmpFolder}/sample-image.jpeg`)
      .field({
        name: 'Name Valid',
        crp: unique.crp,
        phone: unique.phone,
        email: uniqueEmail,
        password: 'validpassword1',
        pricePerSession: unique.pricePerSession,
        specialtiesInput: [],
      })

    expect(createResponse.statusCode).toBe(201)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const uniqueEmail = `other+${Date.now()}${Math.random().toString(36).slice(2, 8)}@mail.com`
    const psychologist = createFakePsychologist({
      email: uniqueEmail,
    })
    await savePsychologistWithWallet({
      psychologist,
      psychologistsRepository,
      walletsRepository,
    })

    const createResponse = await request(app)
      .post(`${appConfig.api.baseUrl}/psychologists`)
      .set('Content-Type', 'multipart/form-data')
      .attach('avatarFile', `${appConfig.storage.folders.tmpFolder}/sample-image.jpeg`)
      .field({
        name: 'Name Valid',
        crp: '01/010101',
        phone: '5537991440678',
        email: uniqueEmail,
        password: 'validpassword1',
        pricePerSession: 10000,
        specialtiesInput: [],
      })

    expect(createResponse.statusCode).toBe(400)
    expect(createResponse.body.error.name).toEqual('AlreadyExistsError')
  })

  test('Deve obter erro ao receber valor inválido', async () => {
    const createResponse = await request(app)
      .post(`${appConfig.api.baseUrl}/psychologists`)
      .set('Content-Type', 'multipart/form-data')
      .attach('avatarFile', `${appConfig.storage.folders.tmpFolder}/sample-image.jpeg`)
      .field({
        name: 'Name Valid',
        crp: 'invalid',
        phone: '5537991440678',
        email: 'unique@mail.com',
        password: 'validpassword1',
        pricePerSession: 10000,
        specialtiesInput: [],
      })

    expect(createResponse.statusCode).toBe(422)
  })
})
