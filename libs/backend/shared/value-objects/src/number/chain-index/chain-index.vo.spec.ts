import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { ChainIndex } from './chain-index.vo'

const VALID_CHAIN_INDEX = 3
const INVALID_CHAIN_INDEX = 3.851

describe('Value Object - ChainIndex', () => {
  test('Deve aceitar um ChainIndex válido', () => {
    const chainIndexOrError = ChainIndex.create(VALID_CHAIN_INDEX)

    expect(chainIndexOrError.isRight()).toBeTruthy()
    expect(chainIndexOrError.value).toBeInstanceOf(ChainIndex)

    const chainIndex = chainIndexOrError.value as ChainIndex
    expect(chainIndex.value).toEqual(VALID_CHAIN_INDEX)
  })

  test('Não deve aceitar um ChainIndex inválido', () => {
    const chainIndexOrError = ChainIndex.create(INVALID_CHAIN_INDEX as any)

    expect(chainIndexOrError.isLeft()).toBeTruthy()
    expect(chainIndexOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um ChainIndex que não seja um number', () => {
    const chainIndexOrError = ChainIndex.create('8' as any)

    expect(chainIndexOrError.isLeft()).toBeTruthy()
    expect(chainIndexOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const chainIndexOrError = ChainIndex.create(VALID_CHAIN_INDEX)

    expect(chainIndexOrError.isRight()).toBeTruthy()
    expect(chainIndexOrError.value).toBeInstanceOf(ChainIndex)

    const chainIndex = chainIndexOrError.value as ChainIndex

    expect(chainIndex.toString()).toEqual(VALID_CHAIN_INDEX.toString())
  })
})
