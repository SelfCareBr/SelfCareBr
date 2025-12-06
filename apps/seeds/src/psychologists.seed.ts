/* eslint-disable no-console */

import {
  PrismaPsychologistsRepository,
  Psychologist,
  createFakePsychologist,
  createFakePsychologistAvailability,
  PrismaWalletsRepository,
  createFakeWallet,
} from '@backend/modules'
import {
  PrismaClientManager,
  PrismaTransactionScope,
  makeContextProvider,
  prisma,
} from '@backend/shared/database'
import { makeHashProvider } from '@backend/shared/providers'
import { fakerPT_BR as faker } from '@faker-js/faker'

const contextProvider = makeContextProvider()
const clientManager = new PrismaClientManager(prisma, contextProvider)
const transactionScope = new PrismaTransactionScope(prisma, contextProvider)
const psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)
const walletsRepository = new PrismaWalletsRepository(clientManager, transactionScope)

export async function psychologistsSeed(): Promise<Psychologist[]> {
  console.log('🟡 Criando Psicólogos...')

  try {
    const hashProvider = makeHashProvider()
    const hashedPassword = await hashProvider.generateHash('validpassword1')

    const featuredPsychologists = [
      {
        name: 'Dra Helena Costa',
        email: 'helena.costa@selfcare.test',
        crp: '12/123456',
        bio: 'Especialista em TCC com foco em ansiedade e performance.',
        specialties: ['Terapia Cognitivo-Comportamental', 'Ansiedade', 'Performance'],
        pricePerSession: 18000,
        availabilities: [
          createFakePsychologistAvailability({
            weekDay: 'monday',
            timeSlots: ['09:00', '11:00', '15:00', '19:00'],
          }),
          createFakePsychologistAvailability({
            weekDay: 'wednesday',
            timeSlots: ['10:00', '14:00', '16:00'],
          }),
          createFakePsychologistAvailability({
            weekDay: 'friday',
            timeSlots: ['08:00', '12:00'],
          }),
        ],
      },
      {
        name: 'Dr Felipe Almeida',
        email: faker.internet.email({ firstName: 'Felipe', lastName: 'Almeida' }),
        crp: '34/654321',
        bio: 'Atuação em terapia de casal e mediação de conflitos.',
        specialties: ['Terapia de Casal', 'Mediação de Conflitos', 'Comunicação Não Violenta'],
        pricePerSession: 22000,
        availabilities: [
          createFakePsychologistAvailability({
            weekDay: 'tuesday',
            timeSlots: ['08:00', '10:00', '14:00'],
          }),
          createFakePsychologistAvailability({
            weekDay: 'thursday',
            timeSlots: ['11:00', '15:00', '19:00'],
          }),
          createFakePsychologistAvailability({
            weekDay: 'saturday',
            timeSlots: ['09:30', '11:30'],
          }),
        ],
      },
      {
        name: 'Dra Camila Prado',
        email: faker.internet.email({ firstName: 'Camila', lastName: 'Prado' }),
        crp: '56/987654',
        bio: 'Psicodinâmica voltada a luto, depressão e autoconhecimento.',
        specialties: ['Luto', 'Depressão', 'Autoconhecimento'],
        pricePerSession: 20000,
        availabilities: [
          createFakePsychologistAvailability({
            weekDay: 'friday',
            timeSlots: ['09:00', '11:00', '13:00'],
          }),
          createFakePsychologistAvailability({
            weekDay: 'saturday',
            timeSlots: ['09:00', '10:00'],
          }),
          createFakePsychologistAvailability({ weekDay: 'sunday', timeSlots: ['09:30'] }),
        ],
      },
    ]

    const psychologists: Psychologist[] = []

    for (const data of featuredPsychologists) {
      const psychologist = createFakePsychologist({
        ...data,
        password: hashedPassword,
      })

      await walletsRepository.save(createFakeWallet({ id: psychologist.walletId, balance: 0 }))
      await psychologistsRepository.save(psychologist)
      psychologists.push(psychologist)
    }

    for (let index = 0; index < 5; index++) {
      const weekDays = faker.helpers.arrayElements(
        ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'],
        { min: 2, max: 4 }
      )

      const psychologist = createFakePsychologist({
        name: faker.person.fullName(),
        email: faker.internet.email(),
        bio: faker.lorem.sentence(),
        specialties: faker.helpers
          .shuffle([
            'Ansiedade',
            'Depressão',
            'Terapia Familiar',
            'Terapia de Casal',
            'Mindfulness',
            'Burnout',
            'Autoestima',
          ])
          .slice(0, 3),
        pricePerSession: faker.number.int({ min: 12000, max: 28000 }),
        password: hashedPassword,
        availabilities: weekDays.map((day) =>
          createFakePsychologistAvailability({
            weekDay: day,
            timeSlots: faker.helpers.arrayElements(
              ['08:00', '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '18:00', '19:00'],
              { min: 2, max: 3 }
            ),
          })
        ),
      })

      await walletsRepository.save(createFakeWallet({ id: psychologist.walletId, balance: 0 }))
      await psychologistsRepository.save(psychologist)
      psychologists.push(psychologist)
    }

    console.log('🟢 Sucesso ao criar Psicólogos!')
    return psychologists
  } catch (error) {
    console.log('🔴 Erro ao criar Psicólogos!')
    throw error
  }
}
