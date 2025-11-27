import {
  PsychologistsRepositoryInterface,
  PrismaPsychologistsRepository,
  createAuthenticatedFakePsychologist,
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

describe('Controller - ListPsychologists', () => {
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

    const { psychologist, accessToken } = createAuthenticatedFakePsychologist()
    await psychologistsRepository.save(psychologist)

    validAccessToken = accessToken
  })

  afterEach(() => {
    cleanTmpHelper()
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const createResponse = await request(app)
      .get(`${appConfig.api.baseUrl}/psychologists`)
      .set('x-access-token', validAccessToken)

    expect(createResponse.statusCode).toBe(200)
  })

  test('Deve obter erro se não estiver autenticado', async () => {
    const createResponse = await request(app).get(`${appConfig.api.baseUrl}/psychologists`)

    expect(createResponse.statusCode).toBe(401)
    expect(createResponse.body.error.name).toEqual('AccessTokenRequiredError')
  })
})
