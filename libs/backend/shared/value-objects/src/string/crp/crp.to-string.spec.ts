import { crpToString } from './crp.to-string'

describe('Value Object - CRP toString', () => {
  test('prefix with CRP', () => {
    expect(crpToString('06/12345')).toBe('CRP 06/12345')
    expect(crpToString('06/12345-SP')).toBe('CRP 06/12345-SP')
  })
})
