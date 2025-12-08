import {
  makeContextProvider,
  PrismaClientManager,
  PrismaTransactionScope,
} from '@backend/shared/database'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  Email,
  PersonName,
} from '@backend/shared/value-objects'
import { PrismaClient } from '@prisma/client'

import { createFakeWallet } from '../../../../wallets/domain'
import { WalletsRepositoryInterface } from '../../../../wallets/domain/contracts/database/repositories'
import { InMemoryWalletsRepository } from '../../../../wallets/infra/database/in-memory'
import { PrismaWalletsRepository } from '../../../../wallets/infra/database/prisma/repositories'
import {
  createFakePsychologist,
  createFakePsychologistAvailability,
  PsychologistsRepositoryInterface,
} from '../../../domain'
import { InMemoryPsychologistsRepository } from '../in-memory'
import { PrismaPsychologistsRepository } from '../prisma/repositories'

const prismaClient = new PrismaClient()
const contextProvider = makeContextProvider()
const clientManager = new PrismaClientManager(prismaClient, contextProvider)
const transactionScope = new PrismaTransactionScope(prismaClient, contextProvider)

const repositories: {
  psychologistsRepository: PsychologistsRepositoryInterface
  walletsRepository: WalletsRepositoryInterface
}[] = []

repositories.push({
  psychologistsRepository: new InMemoryPsychologistsRepository(),
  walletsRepository: new InMemoryWalletsRepository(),
})
repositories.push({
  psychologistsRepository: new PrismaPsychologistsRepository(clientManager, transactionScope),
  walletsRepository: new PrismaWalletsRepository(clientManager, transactionScope),
})

describe.each(repositories)(
  'Repository - PrismaPsychologists',
  ({
    psychologistsRepository: psychologistsRepositoryParam,
    walletsRepository: walletsRepositoryParam,
  }) => {
    let psychologistsRepository = psychologistsRepositoryParam
    let walletsRepository = walletsRepositoryParam
    const REPOSITORY_NAME = psychologistsRepository.constructor.name

    afterEach(async () => {
      if (psychologistsRepository.constructor.name === 'PrismaPsychologistsRepository') {
        await prismaClient.psychologistAvailabilityModel.deleteMany()
        await prismaClient.psychologistModel.deleteMany()
        await prismaClient.walletModel.deleteMany()
      } else {
        psychologistsRepository = new InMemoryPsychologistsRepository()
        walletsRepository = new InMemoryWalletsRepository()
      }
    })

    async function savePsychologistWithWallet(
      psychologist: ReturnType<typeof createFakePsychologist>
    ) {
      const wallet = createFakeWallet({ id: psychologist.walletId })
      await walletsRepository.save(wallet)
      await psychologistsRepository.save(psychologist)
    }

    test(`save - com inserção (${REPOSITORY_NAME})`, async () => {
      const psychologist = createFakePsychologist()
      await savePsychologistWithWallet(psychologist)

      const psychologistOnDatabase = await psychologistsRepository.findFirst({
        filter: {
          id: psychologist.id,
        },
        activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
          .value as ActivatedStatusFilter,
      })

      expect(psychologistOnDatabase?.toPresentation()).toEqual(psychologist.toPresentation())
    })

    test(`save - com atualização (${REPOSITORY_NAME})`, async () => {
      const psychologist = createFakePsychologist({
        name: 'Old Name',
      })
      await savePsychologistWithWallet(psychologist)

      psychologist.updateName(PersonName.create('New Name').value as PersonName)
      psychologist.updateAvailabilities([
        createFakePsychologistAvailability({ weekDay: 'tuesday', timeSlots: ['11:00'] }),
      ])
      await psychologistsRepository.save(psychologist)

      const psychologistOnDatabase = await psychologistsRepository.findFirst({
        filter: {
          id: psychologist.id,
        },
        activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
          .value as ActivatedStatusFilter,
      })

      expect(psychologistOnDatabase?.toPresentation()).toEqual(psychologist.toPresentation())
    })

    test('deve inserir horários válidos', async () => {
      const psychologist = createFakePsychologist({
        availabilities: [
          createFakePsychologistAvailability({ weekDay: 'monday', timeSlots: ['09:00', '10:00'] }),
        ],
      })

      await savePsychologistWithWallet(psychologist)

      const saved = await psychologistsRepository.findFirst({
        filter: { id: psychologist.id },
        activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
          .value as ActivatedStatusFilter,
      })

      expect(saved?.availabilities[0].timeSlots).toEqual(['09:00', '10:00'])
    })

    test('deve atualizar horários válidos', async () => {
      const psychologist = createFakePsychologist({
        availabilities: [
          createFakePsychologistAvailability({ weekDay: 'monday', timeSlots: ['09:00'] }),
        ],
      })

      await savePsychologistWithWallet(psychologist)

      psychologist.updateAvailabilities([
        createFakePsychologistAvailability({ weekDay: 'monday', timeSlots: ['11:00'] }),
      ])

      await psychologistsRepository.save(psychologist)

      const saved = await psychologistsRepository.findFirst({
        filter: { id: psychologist.id },
        activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
          .value as ActivatedStatusFilter,
      })

      expect(saved?.availabilities[0].timeSlots).toEqual(['11:00'])
    })

    test('deve deletar horários válidos', async () => {
      const psychologist = createFakePsychologist({
        availabilities: [
          createFakePsychologistAvailability({ weekDay: 'monday', timeSlots: ['09:00'] }),
        ],
      })

      await savePsychologistWithWallet(psychologist)

      psychologist.updateAvailabilities([])
      await psychologistsRepository.save(psychologist)

      const saved = await psychologistsRepository.findFirst({
        filter: { id: psychologist.id },
        activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
          .value as ActivatedStatusFilter,
      })

      expect(saved?.availabilities).toEqual([])
    })

    test(`findFirst por id (${REPOSITORY_NAME})`, async () => {
      const psychologist = createFakePsychologist({
        availabilities: [
          createFakePsychologistAvailability({ weekDay: 'monday', timeSlots: ['09:00'] }),
        ],
      })
      await savePsychologistWithWallet(psychologist)

      const psychologistOnDatabase = await psychologistsRepository.findFirst({
        filter: {
          id: psychologist.id,
        },
        activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
          .value as ActivatedStatusFilter,
      })

      expect(psychologistOnDatabase?.toPresentation()).toEqual(psychologist.toPresentation())
    })

    test(`findFirst por crp (${REPOSITORY_NAME})`, async () => {
      const psychologist = createFakePsychologist()
      await savePsychologistWithWallet(psychologist)

      const psychologistOnDatabase = await psychologistsRepository.findFirst({
        filter: { crp: psychologist.props.crp },
        activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
          .value as ActivatedStatusFilter,
      })

      expect(psychologistOnDatabase?.toPresentation()).toEqual(psychologist.toPresentation())
    })

    test(`findFirst por phone (${REPOSITORY_NAME})`, async () => {
      const psychologist = createFakePsychologist()
      await savePsychologistWithWallet(psychologist)

      const psychologistOnDatabase = await psychologistsRepository.findFirst({
        filter: { phone: psychologist.props.phone },
        activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
          .value as ActivatedStatusFilter,
      })

      expect(psychologistOnDatabase?.toPresentation()).toEqual(psychologist.toPresentation())
    })

    test(`findFirst por email (${REPOSITORY_NAME})`, async () => {
      const psychologist = createFakePsychologist({ email: 'valid@mail.com' })
      await savePsychologistWithWallet(psychologist)

      const psychologistOnDatabase = await psychologistsRepository.findFirst({
        filter: { email: psychologist.props.email as Email },
        activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
          .value as ActivatedStatusFilter,
      })

      expect(psychologistOnDatabase?.toPresentation()).toEqual(psychologist.toPresentation())
    })

    test(`isExists por id (${REPOSITORY_NAME})`, async () => {
      const psychologist = createFakePsychologist()
      await savePsychologistWithWallet(psychologist)

      const psychologistExistsOnDatabase = await psychologistsRepository.isExists({
        filter: {
          id: psychologist.id,
        },
        activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
          .value as ActivatedStatusFilter,
      })

      expect(psychologistExistsOnDatabase).toBeTruthy()
    })

    test(`isExists por crp (${REPOSITORY_NAME})`, async () => {
      const psychologist = createFakePsychologist()
      await savePsychologistWithWallet(psychologist)

      const psychologistExistsOnDatabase = await psychologistsRepository.isExists({
        filter: { crp: psychologist.props.crp },
        activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
          .value as ActivatedStatusFilter,
      })

      expect(psychologistExistsOnDatabase).toBeTruthy()
    })

    test(`isExists por phone (${REPOSITORY_NAME})`, async () => {
      const psychologist = createFakePsychologist()
      await savePsychologistWithWallet(psychologist)

      const psychologistExistsOnDatabase = await psychologistsRepository.isExists({
        filter: { phone: psychologist.props.phone },
        activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
          .value as ActivatedStatusFilter,
      })

      expect(psychologistExistsOnDatabase).toBeTruthy()
    })

    test(`findFirst por email (${REPOSITORY_NAME})`, async () => {
      const psychologist = createFakePsychologist({ email: 'valid@mail.com' })
      await savePsychologistWithWallet(psychologist)

      const psychologistExistsOnDatabase = await psychologistsRepository.isExists({
        filter: { email: psychologist.props.email as Email },
        activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
          .value as ActivatedStatusFilter,
      })

      expect(psychologistExistsOnDatabase).toBeTruthy()
    })

    test(`findMany (${REPOSITORY_NAME})`, async () => {
      const psychologist1 = createFakePsychologist({
        crp: '06/123456',
        phone: '5537996690462',
      })
      const psychologist2 = createFakePsychologist({
        crp: '06/654321',
        phone: '5537996690463',
      })
      const psychologist3 = createFakePsychologist({
        crp: '06/000000',
        phone: '5537996690464',
      })

      await savePsychologistWithWallet(psychologist1)
      await savePsychologistWithWallet(psychologist2)
      await savePsychologistWithWallet(psychologist3)

      const psychologistsExistsOnDatabase = await psychologistsRepository.findMany({
        activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
          .value as ActivatedStatusFilter,
      })

      expect(psychologistsExistsOnDatabase).toHaveLength(3)
    })

    test(`findMany com filtro de ids (${REPOSITORY_NAME})`, async () => {
      const psychologist1 = createFakePsychologist({
        crp: '06/123456',
        phone: '5537996690462',
      })
      const psychologist2 = createFakePsychologist({
        crp: '06/654321',
        phone: '5537996690463',
      })
      const psychologist3 = createFakePsychologist({
        crp: '06/000000',
        phone: '5537996690464',
      })

      await savePsychologistWithWallet(psychologist1)
      await savePsychologistWithWallet(psychologist2)
      await savePsychologistWithWallet(psychologist3)

      const psychologistsExistsOnDatabase = await psychologistsRepository.findMany({
        filter: {
          ids: [psychologist1.id, psychologist3.id],
        },
        activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
          .value as ActivatedStatusFilter,
      })

      expect(psychologistsExistsOnDatabase).toHaveLength(2)
    })
  }
)
