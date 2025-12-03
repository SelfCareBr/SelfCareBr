import {
  makeContextProvider,
  prisma,
  PrismaClientManager,
  PrismaTransactionScope,
} from '@backend/shared/database'
import {
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
  Email,
  PersonName,
} from '@backend/shared/value-objects'

import { createFakePsychologist, PsychologistsRepositoryInterface } from '../../../domain'
import { InMemoryPsychologistsRepository } from '../in-memory'
import { PrismaPsychologistsRepository } from '../prisma/repositories'

const contextProvider = makeContextProvider()
const clientManager = new PrismaClientManager(prisma, contextProvider)
const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

const psychologistsRepositories: PsychologistsRepositoryInterface[] = []

psychologistsRepositories.push(new InMemoryPsychologistsRepository())
psychologistsRepositories.push(new PrismaPsychologistsRepository(clientManager, transactionScope))

describe.each(psychologistsRepositories)(
  'Repository - PrismaPsychologists',
  (psychologistsRepository) => {
    const REPOSITORY_NAME = psychologistsRepository.constructor.name

    afterEach(async () => {
      if (psychologistsRepository.constructor.name === 'PrismaPsychologistsRepository') {
        await prisma.psychologistModel.deleteMany()
      } else {
        psychologistsRepository = new InMemoryPsychologistsRepository()
      }
    })

    test(`save - com inserção (${REPOSITORY_NAME})`, async () => {
      const psychologist = createFakePsychologist()
      await psychologistsRepository.save(psychologist)

      const psychologistOnDatabase = await psychologistsRepository.findFirst({
        filter: {
          id: psychologist.id,
        },
        activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
          .value as ActivatedStatusFilter,
      })

      expect(JSON.stringify(psychologistOnDatabase)).toEqual(JSON.stringify(psychologist))
    })

    test(`save - com atualização (${REPOSITORY_NAME})`, async () => {
      const psychologist = createFakePsychologist({ name: 'Old Name' })
      await psychologistsRepository.save(psychologist)

      psychologist.updateName(PersonName.create('New Name').value as PersonName)
      await psychologistsRepository.save(psychologist)

      const psychologistOnDatabase = await psychologistsRepository.findFirst({
        filter: {
          id: psychologist.id,
        },
        activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
          .value as ActivatedStatusFilter,
      })

      expect(JSON.stringify(psychologistOnDatabase)).toEqual(JSON.stringify(psychologist))
    })

    test(`findFirst por id (${REPOSITORY_NAME})`, async () => {
      const psychologist = createFakePsychologist()
      await psychologistsRepository.save(psychologist)

      const psychologistOnDatabase = await psychologistsRepository.findFirst({
        filter: {
          id: psychologist.id,
        },
        activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
          .value as ActivatedStatusFilter,
      })

      expect(JSON.stringify(psychologistOnDatabase)).toEqual(JSON.stringify(psychologist))
    })

    test(`findFirst por crp (${REPOSITORY_NAME})`, async () => {
      const psychologist = createFakePsychologist()
      await psychologistsRepository.save(psychologist)

      const psychologistOnDatabase = await psychologistsRepository.findFirst({
        filter: { crp: psychologist.props.crp },
        activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
          .value as ActivatedStatusFilter,
      })

      expect(JSON.stringify(psychologistOnDatabase)).toEqual(JSON.stringify(psychologist))
    })

    test(`findFirst por phone (${REPOSITORY_NAME})`, async () => {
      const psychologist = createFakePsychologist()
      await psychologistsRepository.save(psychologist)

      const psychologistOnDatabase = await psychologistsRepository.findFirst({
        filter: { phone: psychologist.props.phone },
        activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
          .value as ActivatedStatusFilter,
      })

      expect(JSON.stringify(psychologistOnDatabase)).toEqual(JSON.stringify(psychologist))
    })

    test(`findFirst por email (${REPOSITORY_NAME})`, async () => {
      const psychologist = createFakePsychologist({ email: 'valid@mail.com' })
      await psychologistsRepository.save(psychologist)

      const psychologistOnDatabase = await psychologistsRepository.findFirst({
        filter: { email: psychologist.props.email as Email },
        activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
          .value as ActivatedStatusFilter,
      })

      expect(JSON.stringify(psychologistOnDatabase)).toEqual(JSON.stringify(psychologist))
    })

    test(`isExists por id (${REPOSITORY_NAME})`, async () => {
      const psychologist = createFakePsychologist()
      await psychologistsRepository.save(psychologist)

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
      await psychologistsRepository.save(psychologist)

      const psychologistExistsOnDatabase = await psychologistsRepository.isExists({
        filter: { crp: psychologist.props.crp },
        activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
          .value as ActivatedStatusFilter,
      })

      expect(psychologistExistsOnDatabase).toBeTruthy()
    })

    test(`isExists por phone (${REPOSITORY_NAME})`, async () => {
      const psychologist = createFakePsychologist()
      await psychologistsRepository.save(psychologist)

      const psychologistExistsOnDatabase = await psychologistsRepository.isExists({
        filter: { phone: psychologist.props.phone },
        activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
          .value as ActivatedStatusFilter,
      })

      expect(psychologistExistsOnDatabase).toBeTruthy()
    })

    test(`findFirst por email (${REPOSITORY_NAME})`, async () => {
      const psychologist = createFakePsychologist({ email: 'valid@mail.com' })
      await psychologistsRepository.save(psychologist)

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

      await psychologistsRepository.save(psychologist1)
      await psychologistsRepository.save(psychologist2)
      await psychologistsRepository.save(psychologist3)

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

      await psychologistsRepository.save(psychologist1)
      await psychologistsRepository.save(psychologist2)
      await psychologistsRepository.save(psychologist3)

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
