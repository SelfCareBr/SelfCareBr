import {
  Psychologist,
  PrismaPsychologistsRepository,
  createFakePsychologist,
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
import { savePsychologistWithWallet } from '../../helpers/persist-entities-with-wallet'

describe('Controller - SigninPsychologistAuthenticate', () => {
  let contextProvider: ContextProviderInterface
  let clientManager: PrismaClientManager
  let transactionScope: TransactionScope
  let psychologistsRepository: PrismaPsychologistsRepository
  let walletsRepository: PrismaWalletsRepository
  let psychologist: Psychologist

  beforeAll(async () => {
    contextProvider = makeContextProvider()
    clientManager = new PrismaClientManager(prisma, contextProvider)
    transactionScope = new PrismaTransactionScope(prisma, contextProvider)

    psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)
    walletsRepository = new PrismaWalletsRepository(clientManager, transactionScope)

    psychologist = createFakePsychologist()
    await savePsychologistWithWallet({
      psychologist,
      psychologistsRepository,
      walletsRepository,
    })
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const response = await request(app).post(`${appConfig.api.baseUrl}/psychologists/signin`).send({
      crp: psychologist.crp,
      password: 'validpassword1',
    })

    expect(response.status).toBe(200)
    expect(response.body.success).toHaveProperty('id')
    expect(response.body.success).toHaveProperty('phone')
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const notOnDatabasePsychologistCrp = createFakePsychologist().crp

    const response = await request(app).post(`${appConfig.api.baseUrl}/psychologists/signin`).send({
      crp: notOnDatabasePsychologistCrp,
      password: 'validpassword1',
    })

    expect(response.status).toBe(401)
    expect(response.body.error.name).toEqual('InvalidCredentialsError')
  })
})
