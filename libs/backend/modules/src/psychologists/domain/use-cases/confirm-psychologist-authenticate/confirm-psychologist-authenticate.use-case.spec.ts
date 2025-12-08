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
  InMemoryPsychologistConfirmationCodesRepository,
  InMemoryPsychologistsRepository,
} from '../../../infra/database/in-memory'
import {
  PsychologistConfirmationCodesRepositoryInterface,
  PsychologistsRepositoryInterface,
} from '../../contracts/database/repositories'
import { createFakePsychologist, createFakePsychologistConfirmationCode } from '../../entities'
import { AuthenticationTokensPsychologistService } from '../../services/authentication-tokens-psychologist'
import { ConfirmPsychologistAuthenticateUseCase } from './confirm-psychologist-authenticate.use-case'

let psychologistsRepository: PsychologistsRepositoryInterface
let psychologistConfirmationCodesRepository: PsychologistConfirmationCodesRepositoryInterface
let jwtProvider: JwtProviderInterface
let storageProvider: StorageProviderInterface
let confirmPsychologistAuthenticate: ConfirmPsychologistAuthenticateUseCase
let walletsRepository: InMemoryWalletsRepository

describe('UseCase - ConfirmPsychologistAuthenticate', () => {
  async function preparePsychologist() {
    const psychologist = createFakePsychologist()
    const wallet = createFakeWallet({ id: psychologist.walletId })
    await walletsRepository.save(wallet)
    await psychologistsRepository.save(psychologist)
    return psychologist
  }

  beforeEach(() => {
    psychologistsRepository = new InMemoryPsychologistsRepository()
    psychologistConfirmationCodesRepository = new InMemoryPsychologistConfirmationCodesRepository()
    walletsRepository = new InMemoryWalletsRepository()
    jwtProvider = new JsonWebTokenJwtProvider()
    storageProvider = new FakeStorageProvider()

    const authenticationTokensPsychologistService = new AuthenticationTokensPsychologistService(
      jwtProvider
    )

    confirmPsychologistAuthenticate = new ConfirmPsychologistAuthenticateUseCase(
      psychologistsRepository,
      psychologistConfirmationCodesRepository,
      storageProvider,
      walletsRepository,
      authenticationTokensPsychologistService
    )
  })

  test('Deve ser possível confirmar o motorista no Signup enviando crp válido', async () => {
    const psychologist = createFakePsychologist()
    const wallet = createFakeWallet({ id: psychologist.walletId })
    await walletsRepository.save(wallet)
    await psychologistsRepository.save(psychologist)

    const psychologistConfirmationCode = createFakePsychologistConfirmationCode({
      phone: psychologist.phone,
      confirmationCode: '123456',
    })
    await psychologistConfirmationCodesRepository.create(psychologistConfirmationCode)

    const result = await confirmPsychologistAuthenticate.execute({
      crp: psychologist.props.crp,
      confirmationCode: psychologistConfirmationCode.props.confirmationCode,
    })

    expect(result.isRight()).toBeTruthy()
    expect(result.value).toEqual(
      expect.objectContaining({
        accessToken: expect.any(String),
        refreshToken: expect.any(String),
        psychologist: {
          id: psychologist.id.value,
          name: psychologist.name,
          avatar: psychologist.avatar,
          crp: psychologist.crp,
          phone: psychologist.phone,
          email: psychologist.email,
          createdAt: psychologist.createdAt.value.toISOString(),
          wallet: {
            id: expect.any(String),
            balance: 0,
          },
        },
      })
    )
  })

  test('Deve remover os códigos de confirmação do bd em caso de sucesso', async () => {
    const psychologist = await preparePsychologist()

    const psychologistConfirmationCode = createFakePsychologistConfirmationCode({
      phone: psychologist.phone,
      confirmationCode: '123456',
    })
    await psychologistConfirmationCodesRepository.create(psychologistConfirmationCode)

    const result = await confirmPsychologistAuthenticate.execute({
      crp: psychologist.props.crp,
      confirmationCode: psychologistConfirmationCode.props.confirmationCode,
    })

    const psychologistConfirmationCodeOnDatabase =
      await psychologistConfirmationCodesRepository.findFirst({
        phone: psychologist.props.phone,
      })

    expect(result.isRight()).toBeTruthy()
    expect(psychologistConfirmationCodeOnDatabase).toEqual(null)
  })

  test('Deve retornar um access token válido', async () => {
    const psychologist = await preparePsychologist()

    const psychologistConfirmationCode = createFakePsychologistConfirmationCode({
      phone: psychologist.phone,
      confirmationCode: '123456',
    })
    await psychologistConfirmationCodesRepository.create(psychologistConfirmationCode)

    const result = await confirmPsychologistAuthenticate.execute({
      crp: psychologist.props.crp,
      confirmationCode: psychologistConfirmationCode.props.confirmationCode,
    })

    expect(result.isRight()).toBeTruthy()

    const { accessToken } = result.value as any

    const { sub } = jwtProvider.verify(accessToken, appConfig.jwt.psychologist.accessToken.secret)
      .value as JwtTokenPayload

    expect(sub).toEqual(psychologist.id.value)
  })

  test('Deve retornar um refresh token válido', async () => {
    const psychologist = await preparePsychologist()

    const psychologistConfirmationCode = createFakePsychologistConfirmationCode({
      phone: psychologist.phone,
      confirmationCode: '123456',
    })
    await psychologistConfirmationCodesRepository.create(psychologistConfirmationCode)

    const result = await confirmPsychologistAuthenticate.execute({
      crp: psychologist.props.crp,
      confirmationCode: psychologistConfirmationCode.props.confirmationCode,
    })

    expect(result.isRight()).toBeTruthy()

    const { refreshToken } = result.value as any
    const { sub } = jwtProvider.verify(refreshToken, appConfig.jwt.psychologist.refreshToken.secret)
      .value as JwtTokenPayload

    expect(sub).toEqual(psychologist.id.value)
  })

  test('Deve salvar o refresh token no banco de dados', async () => {
    const psychologist = await preparePsychologist()

    const psychologistConfirmationCode = createFakePsychologistConfirmationCode({
      phone: psychologist.phone,
      confirmationCode: '123456',
    })
    await psychologistConfirmationCodesRepository.create(psychologistConfirmationCode)

    const result = await confirmPsychologistAuthenticate.execute({
      crp: psychologist.props.crp,
      confirmationCode: psychologistConfirmationCode.props.confirmationCode,
    })

    expect(result.isRight()).toBeTruthy()

    const isRefreshTokenSavedOnDatabase = await psychologistsRepository.findFirst({
      filter: {
        id: psychologist.id,
      },
      activatedStatusFilter: ActivatedStatusFilter.create(ActivatedStatusFilterTypes.ONLY_ACTIVATED)
        .value as ActivatedStatusFilter,
    })

    expect(isRefreshTokenSavedOnDatabase?.refreshToken).toBeDefined()
  })

  test('Não deve confirmar a confirmação de autenticação caso o código não exista no banco de dados', async () => {
    const psychologist = await preparePsychologist()

    const psychologistConfirmationCode = createFakePsychologistConfirmationCode({
      phone: psychologist.phone,
      confirmationCode: '123456',
    })

    const result = await confirmPsychologistAuthenticate.execute({
      crp: psychologist.props.crp,
      confirmationCode: psychologistConfirmationCode.props.confirmationCode,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toEqual(new NotFoundError(ListOfEntities.PSYCHOLOGIST_CONFIRMATION_CODE))
  })

  test('Não deve confirmar a confirmação de autenticação caso o código esteja expirado', async () => {
    const psychologist = createFakePsychologist()
    await psychologistsRepository.save(psychologist)

    const psychologistConfirmationCode = createFakePsychologistConfirmationCode({
      phone: psychologist.phone,
      confirmationCode: '123456',
      expiresAt: new Date(),
    })
    await psychologistConfirmationCodesRepository.create(psychologistConfirmationCode)

    const result = await confirmPsychologistAuthenticate.execute({
      crp: psychologist.props.crp,
      confirmationCode: psychologistConfirmationCode.props.confirmationCode,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toEqual(new ExpiredConfirmationCodeError())
  })

  test('Não deve confirmar a confirmação de autenticação caso o psicólogo portador do crp não exista no banco de dados', async () => {
    const psychologist = createFakePsychologist()

    const psychologistConfirmationCode = createFakePsychologistConfirmationCode({
      phone: psychologist.phone,
      confirmationCode: '123456',
    })
    await psychologistConfirmationCodesRepository.create(psychologistConfirmationCode)

    const result = await confirmPsychologistAuthenticate.execute({
      crp: psychologist.props.crp,
      confirmationCode: psychologistConfirmationCode.props.confirmationCode,
    })

    expect(result.isLeft()).toBeTruthy()
    expect(result.value).toEqual(new NotFoundError(ListOfEntities.PSYCHOLOGIST))
  })
})
