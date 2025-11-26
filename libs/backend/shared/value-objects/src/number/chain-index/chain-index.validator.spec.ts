import { isChainIndexValid } from './chain-index.validator'

const validChainIndex = [0, 1, 3, 7, 10, 23]
const invalidChainIndex = [-1.5, 3.251, -0.1, 5.1]

describe('ChainIndex Validator', () => {
  test.each(validChainIndex)('Deve validar um índice válido', function (rating) {
    expect(isChainIndexValid(rating)).toBeTruthy()
  })

  test.each(invalidChainIndex)('Deve validar um índice inválido', function (rating) {
    expect(isChainIndexValid(rating as any)).toBeFalsy()
  })
})
