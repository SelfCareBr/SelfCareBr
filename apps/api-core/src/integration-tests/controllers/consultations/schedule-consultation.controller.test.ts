import {
  PrismaPsychologistsRepository,
  PrismaUsersRepository,
  PsychologistsRepositoryInterface,
  UsersRepositoryInterface,
  createAuthenticatedFakeUser,
  createFakePsychologist,
  createFakePsychologistAvailability,
  PrismaWalletsRepository,
  createFakeWallet,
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
import {
  savePsychologistWithWallet,
  saveUserWithWallet,
} from '../../helpers/persist-entities-with-wallet'

describe('Controller - ScheduleConsultation', () => {
  let contextProvider: ContextProviderInterface
  let clientManager: PrismaClientManager
  let transactionScope: TransactionScope
  let usersRepository: UsersRepositoryInterface
  let psychologistsRepository: PsychologistsRepositoryInterface
  let walletsRepository: PrismaWalletsRepository
  let validAccessToken: string
  let userId: string

  beforeAll(async () => {
    contextProvider = makeContextProvider()
    clientManager = new PrismaClientManager(prisma, contextProvider)
    transactionScope = new PrismaTransactionScope(prisma, contextProvider)

    usersRepository = new PrismaUsersRepository(clientManager, transactionScope)
    psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)
    walletsRepository = new PrismaWalletsRepository(clientManager, transactionScope)
    await walletsRepository.save(createFakeWallet({ id: appConfig.wallet.selfCareWalletId }))

    const { user, accessToken } = createAuthenticatedFakeUser()
    await saveUserWithWallet({
      user,
      usersRepository,
      walletsRepository,
    })

    validAccessToken = accessToken
    userId = user.id.value
  })

  test('Deve agendar consulta com sucesso', async () => {
    const psychologist = createFakePsychologist({
      availabilities: [
        createFakePsychologistAvailability({ weekDay: 'monday', timeSlots: ['09:00'] }),
      ],
    })

    await savePsychologistWithWallet({
      psychologist,
      psychologistsRepository,
      walletsRepository,
    })

    const response = await request(app)
      .post(`${appConfig.api.baseUrl}/consultations`)
      .set('x-access-token', validAccessToken)
      .send({
        psychologistId: psychologist.id.value,
        date: '2025-02-03',
        timeSlot: '09:00',
      })

    expect(response.statusCode).toBe(200)
    expect(response.body.success.consultation.userId).toEqual(userId)
    expect(response.body.success.consultation.psychologistId).toEqual(psychologist.id.value)
    expect(response.body.success.consultation.status).toEqual('awaiting_payment')
  })

  test('Deve obter erro ao agendar com psicólogo inexistente', async () => {
    const response = await request(app)
      .post(`${appConfig.api.baseUrl}/consultations`)
      .set('x-access-token', validAccessToken)
      .send({
        psychologistId: '8b83c2b0-6b05-45da-9a92-54c5fdfd7d2e',
        date: '2025-02-03',
        timeSlot: '09:00',
      })

    expect(response.statusCode).toBe(400)
    expect(response.body.error.name).toEqual('NotFoundError')
  })

  test('Deve obter erro ao agendar em horário indisponível', async () => {
    const psychologist = createFakePsychologist({
      availabilities: [
        createFakePsychologistAvailability({ weekDay: 'monday', timeSlots: ['10:00'] }),
      ],
    })

    await savePsychologistWithWallet({
      psychologist,
      psychologistsRepository,
      walletsRepository,
    })

    const response = await request(app)
      .post(`${appConfig.api.baseUrl}/consultations`)
      .set('x-access-token', validAccessToken)
      .send({
        psychologistId: psychologist.id.value,
        date: '2025-02-03',
        timeSlot: '09:00',
      })

    expect(response.statusCode).toBe(400)
    expect(response.body.error.name).toEqual('ConsultationSlotUnavailableError')
  })

  test('Deve impedir agendamento duplicado para o mesmo horário', async () => {
    const psychologist = createFakePsychologist({
      availabilities: [
        createFakePsychologistAvailability({ weekDay: 'monday', timeSlots: ['11:00'] }),
      ],
    })

    await savePsychologistWithWallet({
      psychologist,
      psychologistsRepository,
      walletsRepository,
    })

    const payload = {
      psychologistId: psychologist.id.value,
      date: '2025-02-24',
      timeSlot: '11:00',
    }

    const firstResponse = await request(app)
      .post(`${appConfig.api.baseUrl}/consultations`)
      .set('x-access-token', validAccessToken)
      .send(payload)

    expect(firstResponse.statusCode).toBe(200)

    const secondResponse = await request(app)
      .post(`${appConfig.api.baseUrl}/consultations`)
      .set('x-access-token', validAccessToken)
      .send(payload)

    expect(secondResponse.statusCode).toBe(400)
    expect(secondResponse.body.error.name).toEqual('ConsultationAlreadyBookedError')
  })
})
