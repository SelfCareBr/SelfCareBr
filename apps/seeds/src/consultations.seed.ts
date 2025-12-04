/* eslint-disable no-console */

import {
  PrismaConsultationsRepository,
  createFakeConsultation,
  Psychologist,
  User,
} from '@backend/modules'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'
import { ConsultationStatusTypes } from '@backend/shared/value-objects'

const contextProvider = makeContextProvider()
const clientManager = new PrismaClientManager(prisma, contextProvider)
const transactionScope = new PrismaTransactionScope(prisma, contextProvider)
const consultationsRepository = new PrismaConsultationsRepository(clientManager, transactionScope)

const toDate = (daysFromToday: number, hour: number, minute = 0) => {
  const date = new Date()
  date.setHours(0, 0, 0, 0)
  date.setDate(date.getDate() + daysFromToday)
  date.setHours(hour, minute, 0, 0)
  return date
}

export async function consultationsSeed(users: User[], psychologists: Psychologist[]) {
  console.log('🟡 Criando Consultas...')

  try {
    if (users.length < 2 || psychologists.length < 1) {
      console.log('⚠️  Poucos usuários ou psicólogos para popular consultas')
      return []
    }

    const [primaryUser, secondaryUser] = users
    const [primaryPsychologist, secondaryPsychologist] = psychologists

    const payload = [
      createFakeConsultation({
        userId: primaryUser.id.value,
        psychologistId: primaryPsychologist.id.value,
        scheduledAt: toDate(-10, 10),
        status: ConsultationStatusTypes.COMPLETED,
      }),
      createFakeConsultation({
        userId: secondaryUser.id.value,
        psychologistId: primaryPsychologist.id.value,
        scheduledAt: toDate(-5, 18, 30),
        status: ConsultationStatusTypes.COMPLETED,
      }),

      createFakeConsultation({
        userId: primaryUser.id.value,
        psychologistId: secondaryPsychologist?.id.value ?? primaryPsychologist.id.value,
        scheduledAt: toDate(-1, 19, 0),
        status: ConsultationStatusTypes.CANCELED,
      }),

      createFakeConsultation({
        userId: primaryUser.id.value,
        psychologistId: primaryPsychologist.id.value,
        scheduledAt: toDate(0, 15, 0),
        status: ConsultationStatusTypes.SCHEDULED,
      }),

      createFakeConsultation({
        userId: primaryUser.id.value,
        psychologistId: primaryPsychologist.id.value,
        scheduledAt: toDate(2, 9, 0),
        status: ConsultationStatusTypes.SCHEDULED,
      }),
      createFakeConsultation({
        userId: secondaryUser.id.value,
        psychologistId: secondaryPsychologist?.id.value ?? primaryPsychologist.id.value,
        scheduledAt: toDate(7, 11, 30),
        status: ConsultationStatusTypes.SCHEDULED,
      }),
      createFakeConsultation({
        userId: secondaryUser.id.value,
        psychologistId: primaryPsychologist.id.value,
        scheduledAt: toDate(14, 17, 0),
        status: ConsultationStatusTypes.SCHEDULED,
      }),
    ]

    for (const consultation of payload) {
      await consultationsRepository.save(consultation)
    }

    console.log('🟢 Sucesso ao criar Consultas!')
    return payload
  } catch (error) {
    console.log('🔴 Erro ao criar Consultas!')
    throw error
  }
}
