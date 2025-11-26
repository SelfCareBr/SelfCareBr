import { isObjectTypeValid } from './objective-type.validator'

const VALID_OBJETIVE_TYPE = ['signup', 'update']

const INVALID_OBJETIVE_TYPE = ['other']

describe('ObjectiveType Validator', () => {
  test.each(VALID_OBJETIVE_TYPE)('Deve aceitar um ObjectiveType válido', function (type) {
    expect(isObjectTypeValid(type)).toBe(true)
  })

  test.each(INVALID_OBJETIVE_TYPE)('Não deve aceitar um ObjectiveType inválido', function (type) {
    expect(isObjectTypeValid(type)).toBe(false)
  })
})
