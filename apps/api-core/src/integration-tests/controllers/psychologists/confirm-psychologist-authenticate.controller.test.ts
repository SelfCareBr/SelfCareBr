import {
  Psychologist,
  PrismaPsychologistConfirmationCodes,
  PrismaPsychologistsRepository,
  createFakePsychologist,
  createFakePsychologistConfirmationCode,
  PsychologistConfirmationCodesRepositoryInterface,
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

describe('Controller - AuthenticatePsychologist', () => {
  let contextProvider: ContextProviderInterface
  let clientManager: PrismaClientManager
  let transactionScope: TransactionScope
  let psychologistsRepository: PrismaPsychologistsRepository
  let confirmationCodesRepository: PsychologistConfirmationCodesRepositoryInterface
  let walletsRepository: PrismaWalletsRepository
  let psychologist: Psychologist
  let confirmationCode: string

  beforeAll(async () => {
    contextProvider = makeContextProvider()
    clientManager = new PrismaClientManager(prisma, contextProvider)
    transactionScope = new PrismaTransactionScope(prisma, contextProvider)

    psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)
    confirmationCodesRepository = new PrismaPsychologistConfirmationCodes()
    walletsRepository = new PrismaWalletsRepository(clientManager, transactionScope)

    psychologist = createFakePsychologist()
    await savePsychologistWithWallet({
      psychologist,
      psychologistsRepository,
      walletsRepository,
    })

    const psychologistConfirmationCode = createFakePsychologistConfirmationCode({
      phone: psychologist.phone,
    })
    await confirmationCodesRepository.create(psychologistConfirmationCode)

    confirmationCode = psychologistConfirmationCode.confirmationCode
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const response = await request(app)
      .post(`${appConfig.api.baseUrl}/psychologists/confirm-signin`)
      .send({
        crp: psychologist.crp,
        confirmationCode,
      })

    expect(response.status).toBe(200)
    expect(response.body.success).toHaveProperty('accessToken')
    expect(response.body.success).toHaveProperty('refreshToken')
    expect(response.body.success).toHaveProperty('psychologist')
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const notOnDatabasePsychologistCrp = createFakePsychologist().crp

    const response = await request(app)
      .post(`${appConfig.api.baseUrl}/psychologists/confirm-signin`)
      .send({
        crp: notOnDatabasePsychologistCrp,
        confirmationCode,
      })

    expect(response.status).toBe(400)
    expect(response.body.error.name).toEqual('NotFoundError')
  })
})
