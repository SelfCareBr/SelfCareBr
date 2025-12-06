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

describe('Controller - DeletePsychologist', () => {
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
    const psychologistToDelete = createFakePsychologist()
    await savePsychologistWithWallet({
      psychologist: psychologistToDelete,
      psychologistsRepository,
      walletsRepository,
    })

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
    await savePsychologistWithWallet({
      psychologist: psychologistToDelete,
      psychologistsRepository,
      walletsRepository,
    })

    const response = await request(app).delete(
      `${appConfig.api.baseUrl}/psychologists/${psychologistToDelete.id.value}`
    )

    expect(response.statusCode).toBe(401)
    expect(response.body.error.name).toEqual('AccessTokenRequiredError')
  })
})
