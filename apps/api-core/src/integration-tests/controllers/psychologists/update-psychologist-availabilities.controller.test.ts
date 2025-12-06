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
import request from 'supertest'

import { app } from '../../../http/app'
import { savePsychologistWithWallet } from '../../helpers/persist-entities-with-wallet'

describe('Controller - UpdatePsychologistAvailabilities', () => {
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

  test('Deve obter sucesso ao receber dados validos', async () => {
    const psychologistToUpdate = createFakePsychologist()
    await savePsychologistWithWallet({
      psychologist: psychologistToUpdate,
      psychologistsRepository,
      walletsRepository,
    })

    const response = await request(app)
      .put(`${appConfig.api.baseUrl}/psychologists/${psychologistToUpdate.id.value}/availabilities`)
      .set('x-access-token', validAccessToken)
      .send({
        availabilities: [{ weekDay: 'monday', timeSlots: ['09:00', '10:00'] }],
      })

    expect(response.statusCode).toBe(200)
    expect(response.body.success.availabilities).toEqual([
      { weekDay: 'monday', timeSlots: ['09:00', '10:00'] },
    ])
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const psychologistToUpdate = createFakePsychologist()

    const response = await request(app)
      .put(`${appConfig.api.baseUrl}/psychologists/${psychologistToUpdate.id.value}/availabilities`)
      .set('x-access-token', validAccessToken)
      .send({
        availabilities: [{ weekDay: 'monday', timeSlots: ['09:00', '10:00'] }],
      })

    expect(response.statusCode).toBe(400)
    expect(response.body.error.name).toEqual('NotFoundError')
  })

  test('Deve obter erro ao receber horário duplicado', async () => {
    const psychologistToUpdate = createFakePsychologist()
    await savePsychologistWithWallet({
      psychologist: psychologistToUpdate,
      psychologistsRepository,
      walletsRepository,
    })

    const response = await request(app)
      .put(`${appConfig.api.baseUrl}/psychologists/${psychologistToUpdate.id.value}/availabilities`)
      .set('x-access-token', validAccessToken)
      .send({
        availabilities: [{ weekDay: 'monday', timeSlots: ['09:00', '09:00'] }],
      })

    expect(response.statusCode).toBe(400)
    expect(response.body.error.name).toEqual('DuplicatedAvailabilityTimeError')
  })

  test('Deve obter erro se não estiver autenticado', async () => {
    const psychologistToUpdate = createFakePsychologist()
    await savePsychologistWithWallet({
      psychologist: psychologistToUpdate,
      psychologistsRepository,
      walletsRepository,
    })

    const response = await request(app)
      .put(`${appConfig.api.baseUrl}/psychologists/${psychologistToUpdate.id.value}/availabilities`)
      .send({
        availabilities: [{ weekDay: 'monday', timeSlots: ['09:00', '10:00'] }],
      })

    expect(response.statusCode).toBe(401)
    expect(response.body.error.name).toEqual('AccessTokenRequiredError')
  })
})
