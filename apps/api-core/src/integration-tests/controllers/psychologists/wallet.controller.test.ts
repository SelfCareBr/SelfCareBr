import request from 'supertest'

import { prisma } from '@backend/shared/database'
import { app } from '@backend/shared/main/app'
import { JsonWebTokenJwtProvider } from '@backend/shared/providers'

describe('[Integration] Psychologists - Wallet', () => {
  test('deve retornar wallet do psicólogo autenticado', async () => {
    const psychologist = await prisma.psychologistModel.create({
      data: {
        id: '00000000-0000-0000-0000-000000000031',
        name: 'Dr Wallet',
        phone: '5537996690462',
        password: 'hashed',
        crp: '12/123456',
        walletId: '00000000-0000-0000-0000-000000000041',
        createdAt: new Date(),
        updatedAt: new Date(),
        refreshToken: null,
        avatar: null,
        bio: null,
        email: 'wallet-psy@test.com',
        specialties: [],
        deletedAt: null,
        pricePerSession: 1000,
      },
    })

    await prisma.walletModel.create({
      data: {
        id: psychologist.walletId,
        balance: 5000,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    })

    const tokenProvider = new JsonWebTokenJwtProvider()
    const accessToken = tokenProvider.create(
      {
        subject: psychologist.id,
        payload: { isActivated: true },
        expiresIn: '1h',
      },
      process.env.JWT_PSYCHOLOGIST_SECRET ?? 'secret'
    )

    const response = await request(app)
      .get('/api/v1/psychologists/wallet')
      .set('Authorization', `Bearer ${accessToken}`)

    expect(response.statusCode).toBe(200)
    expect(response.body.data.wallet.balance).toBe(5000)
  })
})
