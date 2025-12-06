import { createFakeWallet } from '../../../../domain/entities'
import { WalletMapper } from './wallet.mapper'

describe('Mapper - Wallet', () => {
  test('toModel', () => {
    const entity = createFakeWallet({ balance: 1234 })

    const model = WalletMapper.toModel(entity)

    expect(model).toEqual({
      id: entity.id.value,
      balance: entity.balance,
      createdAt: entity.createdAt.value,
      updatedAt: entity.updatedAt.value,
    })
  })

  test('toDomain', () => {
    const entity = createFakeWallet()
    const model = WalletMapper.toModel(entity)

    const result = WalletMapper.toDomain(model)

    expect(result.toPresentation()).toEqual(entity.toPresentation())
  })
})
