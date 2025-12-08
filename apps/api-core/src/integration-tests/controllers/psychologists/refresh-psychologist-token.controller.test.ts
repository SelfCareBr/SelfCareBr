import {
  Psychologist,
  createFakePsychologist,
  PrismaPsychologistsRepository,
  PrismaPsychologistConfirmationCodes,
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
import { savePsychologistWithWallet } from '../../helpers/persist-entities-with-wallet'

describe('Controller - RefreshPsychologistToken', () => {
  let psychologist: Psychologist
  let contextProvider: ContextProviderInterface
  let clientManager: PrismaClientManager
  let transactionScope: TransactionScope
  let psychologistsRepository: PrismaPsychologistsRepository
  let psychologistConfirmationCodesRepository: PrismaPsychologistConfirmationCodes
  let jwtProvider: JwtProviderInterface
  let hashProvider: HashProviderInterface
  let walletsRepository: PrismaWalletsRepository

  beforeAll(async () => {
    contextProvider = makeContextProvider()
    clientManager = new PrismaClientManager(prisma, contextProvider)
    transactionScope = new PrismaTransactionScope(prisma, contextProvider)
    hashProvider = makeHashProvider()
    psychologistsRepository = new PrismaPsychologistsRepository(clientManager, transactionScope)
    psychologistConfirmationCodesRepository = new PrismaPsychologistConfirmationCodes()
    jwtProvider = new JsonWebTokenJwtProvider()
    walletsRepository = new PrismaWalletsRepository(clientManager, transactionScope)

    psychologist = createFakePsychologist({
      password: await hashProvider.generateHash('validpassword1'),
    })

    await savePsychologistWithWallet({
      psychologist,
      psychologistsRepository,
      walletsRepository,
    })
  })

  test('Deve obter sucesso ao receber dados validos', async () => {
    const signinResponse = await request(app)
      .post(`${appConfig.api.baseUrl}/psychologists/signin`)
      .send({
        crp: psychologist.crp,
        password: 'validpassword1',
      })

    expect(signinResponse.status).toBe(200)

    const psychologistConfirmationCode = await psychologistConfirmationCodesRepository.findFirst({
      phone: psychologist.props.phone,
    })

    const confirmSignInResponse = await request(app)
      .post(`${appConfig.api.baseUrl}/psychologists/confirm-signin`)
      .send({
        crp: psychologist.crp,
        confirmationCode: psychologistConfirmationCode?.confirmationCode,
      })

    expect(confirmSignInResponse.status).toBe(200)

    const refreshToken = confirmSignInResponse.body.success.refreshToken

    const response = await request(app)
      .post(`${appConfig.api.baseUrl}/psychologists/refresh-token`)
      .send({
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
        expiresIn: appConfig.jwt.psychologist.refreshToken.expiresIn,
      },
      appConfig.jwt.psychologist.refreshToken.secret
    )

    const response = await request(app)
      .post(`${appConfig.api.baseUrl}/psychologists/refresh-token`)
      .send({
        refreshToken,
      })

    expect(response.status).toBe(401)
    expect(response.body.error.name).toEqual('InvalidRefreshTokenError')
  })
})
