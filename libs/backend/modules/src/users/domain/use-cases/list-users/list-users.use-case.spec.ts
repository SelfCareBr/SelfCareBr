import { FakeStorageProvider } from '@backend/shared/providers'
import { faker } from '@faker-js/faker'

import { createFakeUser, UsersRepositoryInterface } from '../../..'
import { InMemoryUsersRepository } from '../../../infra/database/in-memory'
import { ListUsersUseCase } from './list-users.use-case'

describe('UseCase - ListUsersUseCase', () => {
  let listUsersUseCase: ListUsersUseCase

  let usersRepository: UsersRepositoryInterface

  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()

    const storageProvider = new FakeStorageProvider()
    listUsersUseCase = new ListUsersUseCase(usersRepository, storageProvider)
  })

  test('Deve listar usuários', async () => {
    const creator = createFakeUser()
    await usersRepository.save(creator)

    const users = [
      createFakeUser({
        name: faker.person.fullName(),
        cpf: '984.397.870-65',
        phone: '5583935125555',
        createdByUserId: creator.id.value,
      }),
      createFakeUser({
        name: faker.person.fullName(),
        cpf: '057.713.960-60',
        phone: '5591936119548',
      }),
      createFakeUser({
        name: faker.person.fullName(),
        cpf: '567.078.190-20',
        phone: '5562921372278',
        createdByUserId: creator.id.value,
      }),
    ]
    for (const user of users) {
      await usersRepository.save(user)
    }

    const result = await listUsersUseCase.execute()

    const expected = [
      {
        id: creator.id.value,
        name: creator.name,
        createdAt: creator.createdAt.value.toISOString(),
        createdByUser: null,
        avatar: null,
        cpf: creator.cpf,
        email: creator.email,
        phone: creator.phone,
      },
      ...users.map((user) => {
        const p = user.toPresentation()
        return {
          id: user.id.value,
          name: user.name,
          createdAt: user.createdAt.value.toISOString(),
          createdByUser: user.createdByUserId
            ? {
                id: creator.id.value,
                name: creator.name,
              }
            : null,
          avatar: p.avatar ? `${user.avatarFolder.value}/${p.avatar}/signed-url` : null,
          cpf: user.cpf,
          email: user.email,
          phone: user.phone,
        }
      }),
    ]

    expect(result).toEqual(expected)
  })
})
