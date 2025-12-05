import {
  PrismaPsychologistsRepository,
  PrismaUsersRepository,
  createAuthenticatedFakePsychologist,
  createAuthenticatedFakeUser,
  createFakePsychologistAvailability,
  PrismaWalletsRepository,
  PrismaConsultationsRepository,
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
import { ConsultationStatus, ConsultationStatusTypes, Uuid } from '@backend/shared/value-objects'
import request from 'supertest'

import { app } from '../../../http/app'
import {
  savePsychologistWithWallet,
  saveUserWithWallet,
} from '../../helpers/persist-entities-with-wallet'

describe('Controller - CompleteConsultation', () => {
  let contextProvider: ContextProviderInterface
  let clientManager: PrismaClientManager
  let transactionScope: TransactionScope
  let usersRepository: PrismaUsersRepository
  let psychologistsRepository: PrismaPsychologistsRepository
  let consultationsRepository: PrismaConsultationsRepository
  let walletsRepository: PrismaWalletsRepository
  let userAccessToken: string
  let psychologistAccessToken: string
  let psychologistId: string

  beforeAll(async () => {
    contextProvider = makeContextProvider()
    clientManager = new PrismaClientManager(prisma, contextProvider)
    transactionScope = new PrismaTransactionScope(prisma, contextProvider)

    usersRepository = new PrismaUsersRepository(clientManager, transactionScope)
    psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)
    consultationsRepository = new PrismaConsultationsRepository(clientManager, transactionScope)
    walletsRepository = new PrismaWalletsRepository(clientManager, transactionScope)
    await walletsRepository.save(createFakeWallet({ id: appConfig.wallet.selfCareWalletId }))

    const { user, accessToken: userToken } = createAuthenticatedFakeUser()
    await saveUserWithWallet({
      user,
      usersRepository,
      walletsRepository,
    })
    userAccessToken = userToken

    const { psychologist, accessToken: psychToken } = createAuthenticatedFakePsychologist({
      availabilities: [
        createFakePsychologistAvailability({ weekDay: 'monday', timeSlots: ['10:00'] }),
      ],
    })
    await savePsychologistWithWallet({
      psychologist,
      psychologistsRepository,
      walletsRepository,
    })
    psychologistAccessToken = psychToken
    psychologistId = psychologist.id.value
  })

  test('deve finalizar consulta com sucesso', async () => {
    const scheduleResponse = await request(app)
      .post(`${appConfig.api.baseUrl}/consultations`)
      .set('x-access-token', userAccessToken)
      .send({
        psychologistId,
        date: '2025-02-03',
        timeSlot: '10:00',
      })

    const consultationId = scheduleResponse.body.success.consultation.id
    await markConsultationAsScheduled(consultationId)

    const response = await request(app)
      .patch(`${appConfig.api.baseUrl}/consultations/${consultationId}/complete`)
      .set('x-access-token', psychologistAccessToken)
      .send()

    expect(response.statusCode).toBe(200)
    expect(response.body.success.consultation.status).toBe('completed')
  })

  test('deve impedir finalizar se não for o psicólogo', async () => {
    const scheduleResponse = await request(app)
      .post(`${appConfig.api.baseUrl}/consultations`)
      .set('x-access-token', userAccessToken)
      .send({
        psychologistId,
        date: '2025-02-10',
        timeSlot: '10:00',
      })

    const consultationId = scheduleResponse.body.success.consultation.id
    await markConsultationAsScheduled(consultationId)

    const { accessToken: otherUserToken } = createAuthenticatedFakeUser()

    const response = await request(app)
      .patch(`${appConfig.api.baseUrl}/consultations/${consultationId}/complete`)
      .set('x-access-token', otherUserToken)
      .send()

    expect(response.statusCode).toBe(400)
    expect(response.body.error.name).toBe('ConsultationActionNotAllowedError')
  })

  async function markConsultationAsScheduled(consultationId: string) {
    const consultation = await consultationsRepository.findById(
      Uuid.create(consultationId).value as Uuid
    )
    if (!consultation) return
    consultation.updateStatus(
      ConsultationStatus.create(ConsultationStatusTypes.SCHEDULED).value as ConsultationStatus
    )
    await consultationsRepository.save(consultation)
  }
})
