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

import { createFakeUser } from '../../../domain'
import { UsersRepositoryInterface } from '../../../domain/contracts'
import { InMemoryUsersRepository } from '../in-memory'
import { PrismaUsersRepository } from '../prisma/repositories'

const contextProvider = makeContextProvider()
const clientManager = new PrismaClientManager(prisma, contextProvider)
const transactionScope = new PrismaTransactionScope(prisma, contextProvider)

const usersRepositories: UsersRepositoryInterface[] = []

usersRepositories.push(new InMemoryUsersRepository())
usersRepositories.push(new PrismaUsersRepository(clientManager, transactionScope))

describe.each(usersRepositories)('Repository - PrismaUsers', (usersRepository) => {
  const REPOSITORY_NAME = usersRepository.constructor.name

  afterEach(async () => {
    if (usersRepository.constructor.name === 'PrismaUsersRepository') {
      await prisma.userModel.deleteMany()
    } else {
      usersRepository = new InMemoryUsersRepository()
    }
  })

  test(`save - com inserção (${REPOSITORY_NAME})`, async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const userOnDatabase = await usersRepository.findFirst({
      filter: {
        id: user.id,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
        .value as ActivatedStatusFilter,
    })

    expect(JSON.stringify(userOnDatabase)).toEqual(JSON.stringify(user))
  })

  test(`save - com atualização (${REPOSITORY_NAME})`, async () => {
    const user = createFakeUser({ name: 'Old Name' })
    await usersRepository.save(user)

    user.updateName(PersonName.create('New Name').value as PersonName)
    await usersRepository.save(user)

    const userOnDatabase = await usersRepository.findFirst({
      filter: {
        id: user.id,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
        .value as ActivatedStatusFilter,
    })

    expect(JSON.stringify(userOnDatabase)).toEqual(JSON.stringify(user))
  })

  test(`findFirst por id (${REPOSITORY_NAME})`, async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const userOnDatabase = await usersRepository.findFirst({
      filter: {
        id: user.id,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
        .value as ActivatedStatusFilter,
    })

    expect(JSON.stringify(userOnDatabase)).toEqual(JSON.stringify(user))
  })

  test(`findFirst por cpf (${REPOSITORY_NAME})`, async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const userOnDatabase = await usersRepository.findFirst({
      filter: { cpf: user.props.cpf },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
        .value as ActivatedStatusFilter,
    })

    expect(JSON.stringify(userOnDatabase)).toEqual(JSON.stringify(user))
  })

  test(`findFirst por phone (${REPOSITORY_NAME})`, async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const userOnDatabase = await usersRepository.findFirst({
      filter: { phone: user.props.phone },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
        .value as ActivatedStatusFilter,
    })

    expect(JSON.stringify(userOnDatabase)).toEqual(JSON.stringify(user))
  })

  test(`findFirst por email (${REPOSITORY_NAME})`, async () => {
    const user = createFakeUser({ email: 'valid@mail.com' })
    await usersRepository.save(user)

    const userOnDatabase = await usersRepository.findFirst({
      filter: { email: user.props.email as Email },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
        .value as ActivatedStatusFilter,
    })

    expect(JSON.stringify(userOnDatabase)).toEqual(JSON.stringify(user))
  })

  test(`isExists por id (${REPOSITORY_NAME})`, async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const userExistsOnDatabase = await usersRepository.isExists({
      filter: {
        id: user.id,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
        .value as ActivatedStatusFilter,
    })

    expect(userExistsOnDatabase).toBeTruthy()
  })

  test(`isExists por cpf (${REPOSITORY_NAME})`, async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const userExistsOnDatabase = await usersRepository.isExists({
      filter: { cpf: user.props.cpf },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
        .value as ActivatedStatusFilter,
    })

    expect(userExistsOnDatabase).toBeTruthy()
  })

  test(`isExists por phone (${REPOSITORY_NAME})`, async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const userExistsOnDatabase = await usersRepository.isExists({
      filter: { phone: user.props.phone },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
        .value as ActivatedStatusFilter,
    })

    expect(userExistsOnDatabase).toBeTruthy()
  })

  test(`findFirst por email (${REPOSITORY_NAME})`, async () => {
    const user = createFakeUser({ email: 'valid@mail.com' })
    await usersRepository.save(user)

    const userExistsOnDatabase = await usersRepository.isExists({
      filter: { email: user.props.email as Email },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
        .value as ActivatedStatusFilter,
    })

    expect(userExistsOnDatabase).toBeTruthy()
  })

  test(`findMany (${REPOSITORY_NAME})`, async () => {
    const user1 = createFakeUser({
      cpf: '643.751.090-09',
      phone: '5537996690462',
    })
    const user2 = createFakeUser({
      cpf: '014.753.580-83',
      phone: '5537996690463',
    })
    const user3 = createFakeUser({
      cpf: '027.166.860-17',
      phone: '5537996690464',
    })

    await usersRepository.save(user1)
    await usersRepository.save(user2)
    await usersRepository.save(user3)

    const usersExistsOnDatabase = await usersRepository.findMany({
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
        .value as ActivatedStatusFilter,
    })

    expect(usersExistsOnDatabase).toHaveLength(3)
  })

  test(`findMany com filtro de ids (${REPOSITORY_NAME})`, async () => {
    const user1 = createFakeUser({
      cpf: '643.751.090-09',
      phone: '5537996690462',
    })
    const user2 = createFakeUser({
      cpf: '014.753.580-83',
      phone: '5537996690463',
    })
    const user3 = createFakeUser({
      cpf: '027.166.860-17',
      phone: '5537996690464',
    })

    await usersRepository.save(user1)
    await usersRepository.save(user2)
    await usersRepository.save(user3)

    const usersExistsOnDatabase = await usersRepository.findMany({
      filter: {
        ids: [user1.id, user3.id],
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
        .value as ActivatedStatusFilter,
    })

    expect(usersExistsOnDatabase).toHaveLength(2)
  })
})
