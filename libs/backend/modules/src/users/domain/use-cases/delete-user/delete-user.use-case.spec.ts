import { ListOfEntities, NotFoundError } from '@backend/shared/errors'
import { ActivatedStatusFilter, ActivatedStatusFilterTypes } from '@backend/shared/value-objects'

import { InMemoryUsersRepository } from '../../../infra/database/in-memory'
import { UsersRepositoryInterface } from '../../contracts/database/repositories'
import { createFakeUser } from '../../entities'
import { DeleteUserUseCase } from './delete-user.use-case'

describe('UseCase - DeleteUser', () => {
  let usersRepository: UsersRepositoryInterface
  let deleteUserUseCase: DeleteUserUseCase

  beforeEach(async () => {
    usersRepository = new InMemoryUsersRepository()

    deleteUserUseCase = new DeleteUserUseCase(usersRepository)
  })

  test('Deve deletar  usuário', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const result = await deleteUserUseCase.execute({
      userId: user.id,
    })

    const userOnDatabase = await usersRepository.findFirst({
      filter: { id: user.id },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.BOTH)
        .value as ActivatedStatusFilter,
    })

    expect(result.isRight()).toBe(true)
    expect(userOnDatabase?.deletedAt).toBeDefined()
  })

  test('Deve retornar NotFoundError sem usuário não existir', async () => {
    const user = createFakeUser()

    const result = await deleteUserUseCase.execute({
      userId: user.id,
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toEqual(new NotFoundError(ListOfEntities.USER))
  })
})
