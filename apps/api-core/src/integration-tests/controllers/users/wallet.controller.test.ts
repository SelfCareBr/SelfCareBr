import request from 'supertest'

import { PrismaUsersRepository } from '@backend/modules'
import { prisma } from '@backend/shared/database'
import { app } from '@backend/shared/main/app'
import { JsonWebTokenJwtProvider } from '@backend/shared/providers'

describe('[Integration] Users - Wallet', () => {
  let usersRepository: PrismaUsersRepository

  beforeAll(async () => {
    usersRepository = new PrismaUsersRepository(
      {
        getClient: () => prisma,
      } as any,
      {
        run: async (cb: any) => cb(),
      } as any
    )
  })

  test('deve retornar wallet do usuário autenticado', async () => {
    const user = await prisma.userModel.create({
      data: {
        id: '00000000-0000-0000-0000-000000000011',
        cpf: '01971752606',
        phone: '5537996690461',
        name: 'User Wallet',
        password: 'hashed',
        walletId: '00000000-0000-0000-0000-000000000021',
        createdAt: new Date(),
        updatedAt: new Date(),
        refreshToken: null,
        avatar: null,
        email: 'wallet@test.com',
        createdByUserId: null,
        deletedAt: null,
      },
    })

    await prisma.walletModel.create({
      data: {
        id: user.walletId,
        balance: 1000,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    })

    const tokenProvider = new JsonWebTokenJwtProvider()
    const accessToken = tokenProvider.create(
      {
        subject: user.id,
        payload: { isActivated: true },
        expiresIn: '1h',
      },
      process.env.JWT_USER_SECRET ?? 'secret'
    )

    const response = await request(app)
      .get('/api/v1/users/wallet')
      .set('Authorization', `Bearer ${accessToken}`)

    expect(response.statusCode).toBe(200)
    expect(response.body.data.wallet.balance).toBe(1000)
  })
})
