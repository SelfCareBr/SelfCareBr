import {
  PrismaPsychologistsRepository,
  PrismaUsersRepository,
  createAuthenticatedFakeUser,
  createFakePsychologist,
  createFakePsychologistAvailability,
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

describe('Controller - CancelConsultation', () => {
  let contextProvider: ContextProviderInterface
  let clientManager: PrismaClientManager
  let transactionScope: TransactionScope
  let usersRepository: PrismaUsersRepository
  let psychologistsRepository: PrismaPsychologistsRepository
  let userAccessToken: string
  let psychologistId: string

  beforeAll(async () => {
    contextProvider = makeContextProvider()
    clientManager = new PrismaClientManager(prisma, contextProvider)
    transactionScope = new PrismaTransactionScope(prisma, contextProvider)

    usersRepository = new PrismaUsersRepository(clientManager, transactionScope)
    psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)

    const { user, accessToken: userToken } = createAuthenticatedFakeUser()
    await usersRepository.save(user)
    userAccessToken = userToken

    const psychologist = createFakePsychologist({
      availabilities: [
        createFakePsychologistAvailability({ weekDay: 'monday', timeSlots: ['09:00'] }),
      ],
    })
    await psychologistsRepository.save(psychologist)
    psychologistId = psychologist.id.value
  })

  test('deve cancelar consulta com sucesso', async () => {
    const scheduleResponse = await request(app)
      .post(`${appConfig.api.baseUrl}/consultations`)
      .set('x-access-token', userAccessToken)
      .send({
        psychologistId,
        date: '2025-02-03',
        timeSlot: '09:00',
      })

    expect(scheduleResponse.statusCode).toBe(200)
    const consultationId = scheduleResponse.body.success.consultation.id

    const cancelResponse = await request(app)
      .patch(`${appConfig.api.baseUrl}/consultations/${consultationId}/cancel`)
      .set('x-access-token', userAccessToken)
      .send()

    expect(cancelResponse.statusCode).toBe(200)
    expect(cancelResponse.body.success.consultation.status).toBe('canceled')
  })

  test('deve impedir cancelamento por não participante', async () => {
    const otherUser = createAuthenticatedFakeUser()
    await usersRepository.save(otherUser.user)

    const scheduleResponse = await request(app)
      .post(`${appConfig.api.baseUrl}/consultations`)
      .set('x-access-token', userAccessToken)
      .send({
        psychologistId,
        date: '2025-02-10',
        timeSlot: '09:00',
      })

    const consultationId = scheduleResponse.body.success.consultation.id

    const cancelResponse = await request(app)
      .patch(`${appConfig.api.baseUrl}/consultations/${consultationId}/cancel`)
      .set('x-access-token', otherUser.accessToken)
      .send()

    expect(cancelResponse.statusCode).toBe(400)
    expect(cancelResponse.body.error.name).toBe('ConsultationActionNotAllowedError')
  })
})
