import {
  User,
  createFakeUser,
  PrismaUsersRepository,
  PrismaUserConfirmationCodes,
  PrismaWalletsRepository,
} from '@backend/modules'
import { appConfig } from '@backend/shared/config'
import {
  ContextProviderInterface,
  PrismaClientManager,
  PrismaTransactionScope,
  TransactionScope,
  prisma,
} from '@backend/shared/database'
import {
  HashProviderInterface,
  JsonWebTokenJwtProvider,
  JwtProviderInterface,
  makeContextProvider,
  makeHashProvider,
} from '@backend/shared/providers'
import request from 'supertest'

import { app } from '../../../http/app'
import { saveUserWithWallet } from '../../helpers/persist-entities-with-wallet'

describe('Controller - RefreshUserToken', () => {
  let user: User
  let contextProvider: ContextProviderInterface
  let clientManager: PrismaClientManager
  let transactionScope: TransactionScope
  let usersRepository: PrismaUsersRepository
  let userConfirmationCodesRepository: PrismaUserConfirmationCodes
  let jwtProvider: JwtProviderInterface
  let hashProvider: HashProviderInterface
  let walletsRepository: PrismaWalletsRepository

  beforeAll(async () => {
    contextProvider = makeContextProvider()
    clientManager = new PrismaClientManager(prisma, contextProvider)
    transactionScope = new PrismaTransactionScope(prisma, contextProvider)
    hashProvider = makeHashProvider()
    usersRepository = new PrismaUsersRepository(clientManager, transactionScope)
    userConfirmationCodesRepository = new PrismaUserConfirmationCodes()
    jwtProvider = new JsonWebTokenJwtProvider()
    walletsRepository = new PrismaWalletsRepository(clientManager, transactionScope)

    user = createFakeUser({
      password: await hashProvider.generateHash('validpassword1'),
    })

    await saveUserWithWallet({
      user,
      usersRepository,
      walletsRepository,
    })
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const signinResponse = await request(app).post(`${appConfig.api.baseUrl}/users/signin`).send({
      cpf: user.cpf,
      password: 'validpassword1',
    })

    expect(signinResponse.status).toBe(200)

    const userConfirmationCode = await userConfirmationCodesRepository.findFirst({
      phone: user.props.phone,
    })

    const confirmSignInResponse = await request(app)
      .post(`${appConfig.api.baseUrl}/users/confirm-signin`)
      .send({
        cpf: user.cpf,
        confirmationCode: userConfirmationCode?.confirmationCode,
      })

    expect(confirmSignInResponse.status).toBe(200)

    const refreshToken = confirmSignInResponse.body.success.refreshToken

    const response = await request(app).post(`${appConfig.api.baseUrl}/users/refresh-token`).send({
      refreshToken,
    })

    expect(response.status).toBe(200)
    expect(response.body.success).toHaveProperty('accessToken')
    expect(response.body.success).toHaveProperty('refreshToken')
  })

  test('Deve obter erro ao receber regra de negócio inválida', async () => {
    const notOnDatabaseId = '43f987d1-1457-4bd2-be40-a4e9064522f5'

    const refreshToken = jwtProvider.create(
      {
        subject: notOnDatabaseId,
        expiresIn: appConfig.jwt.user.refreshToken.expiresIn,
      },
      appConfig.jwt.user.refreshToken.secret
    )

    const response = await request(app).post(`${appConfig.api.baseUrl}/users/refresh-token`).send({
      refreshToken,
    })

    expect(response.status).toBe(401)
    expect(response.body.error.name).toEqual('InvalidRefreshTokenError')
  })
})
