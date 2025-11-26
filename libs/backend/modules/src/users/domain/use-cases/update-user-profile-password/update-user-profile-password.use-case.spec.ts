import { ListOfEntities, NotFoundError } from '@backend/shared/errors'
import { HashProviderInterface, FakeHashProvider } from '@backend/shared/providers'
import {
  Uuid,
  Password,
  ActivatedStatusFilter,
  ActivatedStatusFilterTypes,
} from '@backend/shared/value-objects'

import { InMemoryUsersRepository } from '../../../infra/database/in-memory'
import { UsersRepositoryInterface } from '../../contracts/database/repositories'
import { User, createFakeUser } from '../../entities'
import { UpdateUserProfilePasswordUseCase } from './update-user-profile-password.use-case'

describe('UseCase - UpdateUserProfilePassword', () => {
  let usersRepository: UsersRepositoryInterface
  let hashProvider: HashProviderInterface
  let updateUserProfilePasswordUseCase: UpdateUserProfilePasswordUseCase
  let user: User
  let userId: Uuid

  beforeEach(async () => {
    usersRepository = new InMemoryUsersRepository()
    hashProvider = new FakeHashProvider()
    updateUserProfilePasswordUseCase = new UpdateUserProfilePasswordUseCase(
      usersRepository,
      hashProvider
    )
    user = createFakeUser()
    await usersRepository.save(user)

    userId = user.id
  })

  test('Deve atualizar a nova senha', async () => {
    const password = Password.create('1234567b').value as Password

    const result = await updateUserProfilePasswordUseCase.execute({
      userId,
      password,
    })

    expect(result.isRight()).toBeTruthy()
  })

  test('Deve salvar no banco de dados a nova senha', async () => {
    const password = Password.create('1234567b').value as Password

    const result = await updateUserProfilePasswordUseCase.execute({
      userId,
      password,
    })
    const databaseUser = await usersRepository.findFirst({
      filter: { id: userId },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })
    const hashedPassword = await hashProvider.generateHash('1234567b')

    expect(result.isRight()).toBeTruthy()
    expect(databaseUser?.password).toEqual(hashedPassword)
  })

  test('Deve fazer o processamento de hash na senha recebida', async () => {
    const password = Password.create('1234567b').value as Password

    const spyGenerateHash = jest.spyOn(hashProvider, 'generateHash')

    const result = await updateUserProfilePasswordUseCase.execute({
      userId,
      password,
    })

    expect(result.isRight()).toBeTruthy()
    expect(user.password).toEqual(`hashed-${password.value}`)
    expect(spyGenerateHash).toHaveBeenCalled()
  })

  test('Não deve atualizar um usuário que não existe', async () => {
    const notOnDatabaseUserId = Uuid.create('a24a6ea4-ce75-4665-a070-57453082c256').value as Uuid
    const password = Password.create('1234567b').value as Password

    const result = await updateUserProfilePasswordUseCase.execute({
      userId: notOnDatabaseUserId,
      password,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toBeInstanceOf(NotFoundError)
    expect(result.value).toEqual(new NotFoundError(ListOfEntities.USER))
  })
})
