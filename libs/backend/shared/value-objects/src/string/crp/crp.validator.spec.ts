import { isCrpValid } from './crp.validator'

describe('Value Object - CRP validator', () => {
  test('valid formats', () => {
    expect(isCrpValid('06/12345')).toBe(true)
    expect(isCrpValid('06/123456')).toBe(true)
    expect(isCrpValid('0612345')).toBe(true)
    expect(isCrpValid('06123456')).toBe(true)
    expect(isCrpValid('CRP 06/123456')).toBe(true)
    expect(isCrpValid('06/12345-SP')).toBe(true)
  })

  test('invalid formats', () => {
    expect(isCrpValid('')).toBe(false)
    expect(isCrpValid('123456')).toBe(false)
    expect(isCrpValid('CRP-06/1234')).toBe(false)
    expect(isCrpValid('06/1234')).toBe(false)
    expect(isCrpValid('06/1234567')).toBe(false)
  })
})
