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

describe('Controller - DeletePsychologist', () => {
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
    const psychologistToDelete = createFakePsychologist()
    await psychologistsRepository.save(psychologistToDelete)

    const response = await request(app)
      .delete(`${appConfig.api.baseUrl}/psychologists/${psychologistToDelete.id.value}`)
      .set('x-access-token', validAccessToken)

    expect(response.statusCode).toBe(200)
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const psychologistToDelete = createFakePsychologist()

    const response = await request(app)
      .delete(`${appConfig.api.baseUrl}/psychologists/${psychologistToDelete.id.value}`)
      .set('x-access-token', validAccessToken)

    expect(response.statusCode).toBe(400)
    expect(response.body.error.name).toEqual('NotFoundError')
  })

  test('Deve obter erro se não estiver autenticado', async () => {
    const psychologistToDelete = createFakePsychologist()
    await psychologistsRepository.save(psychologistToDelete)

    const response = await request(app).delete(
      `${appConfig.api.baseUrl}/psychologists/${psychologistToDelete.id.value}`
    )

    expect(response.statusCode).toBe(401)
    expect(response.body.error.name).toEqual('AccessTokenRequiredError')
  })
})
