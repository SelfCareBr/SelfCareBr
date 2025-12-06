import { appConfig } from '@backend/shared/config'
import { ExpiredConfirmationCodeError, ListOfEntities, NotFoundError } from '@backend/shared/errors'
import {
  JwtProviderInterface,
  JwtTokenPayload,
  JsonWebTokenJwtProvider,
  FakeStorageProvider,
  StorageProviderInterface,
} from '@backend/shared/providers'
import { ActivatedStatusFilter, ActivatedStatusFilterTypes } from '@backend/shared/value-objects'

import { createFakeWallet } from '../../../../wallets/domain'
import { InMemoryWalletsRepository } from '../../../../wallets/infra/database/in-memory'
import {
  InMemoryUserConfirmationCodesRepository,
  InMemoryUsersRepository,
} from '../../../infra/database/in-memory'
import {
  UserConfirmationCodesRepositoryInterface,
  UsersRepositoryInterface,
} from '../../contracts/database/repositories'
import { createFakeUser, createFakeUserConfirmationCode } from '../../entities'
import { AuthenticationTokensUserService } from '../../services/authentication-tokens-user'
import { ConfirmUserAuthenticateUseCase } from './confirm-user-authenticate.use-case'

let usersRepository: UsersRepositoryInterface
let userConfirmationCodesRepository: UserConfirmationCodesRepositoryInterface
let jwtProvider: JwtProviderInterface
let storageProvider: StorageProviderInterface
let confirmUserAuthenticate: ConfirmUserAuthenticateUseCase
let walletsRepository: InMemoryWalletsRepository

describe('UseCase - ConfirmUserAuthenticate', () => {
  async function prepareUser() {
    const user = createFakeUser()
    const wallet = createFakeWallet({ id: user.walletId })
    await walletsRepository.save(wallet)
    await usersRepository.save(user)
    return user
  }

  beforeEach(() => {
    usersRepository = new InMemoryUsersRepository()
    userConfirmationCodesRepository = new InMemoryUserConfirmationCodesRepository()
    walletsRepository = new InMemoryWalletsRepository()
    jwtProvider = new JsonWebTokenJwtProvider()
    storageProvider = new FakeStorageProvider()

    const authenticationTokensUserService = new AuthenticationTokensUserService(jwtProvider)

    confirmUserAuthenticate = new ConfirmUserAuthenticateUseCase(
      usersRepository,
      userConfirmationCodesRepository,
      storageProvider,
      walletsRepository,
      authenticationTokensUserService
    )
  })

  test('Deve ser possível confirmar o motorista no Signup enviando cpf válido', async () => {
    const user = createFakeUser()
    const wallet = createFakeWallet({ id: user.walletId })
    await walletsRepository.save(wallet)
    await usersRepository.save(user)

    const userConfirmationCode = createFakeUserConfirmationCode({
      phone: user.phone,
      confirmationCode: '123456',
    })
    await userConfirmationCodesRepository.create(userConfirmationCode)

    const result = await confirmUserAuthenticate.execute({
      cpf: user.props.cpf,
      confirmationCode: userConfirmationCode.props.confirmationCode,
    })

    expect(result.isRight()).toBeTruthy()
    expect(result.value).toEqual(
      expect.objectContaining({
        accessToken: expect.any(String),
        refreshToken: expect.any(String),
        user: {
          id: user.id.value,
          name: user.name,
          avatar: user.avatar,
          cpf: user.cpf,
          phone: user.phone,
          email: user.email,
          createdAt: user.createdAt.value.toISOString(),
          wallet: {
            id: expect.any(String),
            balance: 0,
          },
        },
      })
    )
  })

  test('Deve remover os códigos de confirmação do bd em caso de sucesso', async () => {
    const user = await prepareUser()

    const userConfirmationCode = createFakeUserConfirmationCode({
      phone: user.phone,
      confirmationCode: '123456',
    })
    await userConfirmationCodesRepository.create(userConfirmationCode)

    const result = await confirmUserAuthenticate.execute({
      cpf: user.props.cpf,
      confirmationCode: userConfirmationCode.props.confirmationCode,
    })

    const userConfirmationCodeOnDatabase = await userConfirmationCodesRepository.findFirst({
      phone: user.props.phone,
    })

    expect(result.isRight()).toBeTruthy()
    expect(userConfirmationCodeOnDatabase).toEqual(null)
  })

  test('Deve retornar um access token válido', async () => {
    const user = await prepareUser()

    const userConfirmationCode = createFakeUserConfirmationCode({
      phone: user.phone,
      confirmationCode: '123456',
    })
    await userConfirmationCodesRepository.create(userConfirmationCode)

    const result = await confirmUserAuthenticate.execute({
      cpf: user.props.cpf,
      confirmationCode: userConfirmationCode.props.confirmationCode,
    })

    expect(result.isRight()).toBeTruthy()

    const { accessToken } = result.value as any

    const { sub } = jwtProvider.verify(accessToken, appConfig.jwt.user.accessToken.secret)
      .value as JwtTokenPayload

    expect(sub).toEqual(user.id.value)
  })

  test('Deve retornar um refresh token válido', async () => {
    const user = await prepareUser()

    const userConfirmationCode = createFakeUserConfirmationCode({
      phone: user.phone,
      confirmationCode: '123456',
    })
    await userConfirmationCodesRepository.create(userConfirmationCode)

    const result = await confirmUserAuthenticate.execute({
      cpf: user.props.cpf,
      confirmationCode: userConfirmationCode.props.confirmationCode,
    })

    expect(result.isRight()).toBeTruthy()

    const { refreshToken } = result.value as any
    const { sub } = jwtProvider.verify(refreshToken, appConfig.jwt.user.refreshToken.secret)
      .value as JwtTokenPayload

    expect(sub).toEqual(user.id.value)
  })

  test('Deve salvar o refresh token no banco de dados', async () => {
    const user = await prepareUser()

    const userConfirmationCode = createFakeUserConfirmationCode({
      phone: user.phone,
      confirmationCode: '123456',
    })
    await userConfirmationCodesRepository.create(userConfirmationCode)

    const result = await confirmUserAuthenticate.execute({
      cpf: user.props.cpf,
      confirmationCode: userConfirmationCode.props.confirmationCode,
    })

    expect(result.isRight()).toBeTruthy()

    const isRefreshTokenSavedOnDatabase = await usersRepository.findFirst({
      filter: {
        id: user.id,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    expect(isRefreshTokenSavedOnDatabase?.refreshToken).toBeDefined()
  })

  test('Não deve confirmar a confirmação de autenticação caso o código não exista no banco de dados', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const userConfirmationCode = createFakeUserConfirmationCode({
      phone: user.phone,
      confirmationCode: '123456',
    })

    const result = await confirmUserAuthenticate.execute({
      cpf: user.props.cpf,
      confirmationCode: userConfirmationCode.props.confirmationCode,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toEqual(new NotFoundError(ListOfEntities.USER_CONFIRMATION_CODE))
  })

  test('Não deve confirmar a confirmação de autenticação caso o código esteja expirado', async () => {
    const user = createFakeUser()
    await usersRepository.save(user)

    const userConfirmationCode = createFakeUserConfirmationCode({
      phone: user.phone,
      confirmationCode: '123456',
      expiresAt: new Date(),
    })
    await userConfirmationCodesRepository.create(userConfirmationCode)

    const result = await confirmUserAuthenticate.execute({
      cpf: user.props.cpf,
      confirmationCode: userConfirmationCode.props.confirmationCode,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toEqual(new ExpiredConfirmationCodeError())
  })

  test('Não deve confirmar a confirmação de autenticação caso o usuário portador do cpf não exista no banco de dados', async () => {
    const user = createFakeUser()

    const userConfirmationCode = createFakeUserConfirmationCode({
      phone: user.phone,
      confirmationCode: '123456',
    })
    await userConfirmationCodesRepository.create(userConfirmationCode)

    const result = await confirmUserAuthenticate.execute({
      cpf: user.props.cpf,
      confirmationCode: userConfirmationCode.props.confirmationCode,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toEqual(new NotFoundError(ListOfEntities.USER))
  })
})
