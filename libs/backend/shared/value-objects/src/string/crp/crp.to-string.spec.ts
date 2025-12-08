import { crpToString } from './crp.to-string'

describe('Value Object - CRP toString', () => {
  test('prefix with CRP and apply mask from digits', () => {
    expect(crpToString('0612345')).toBe('CRP 06/12345')
    expect(crpToString('06123456')).toBe('CRP 06/123456')
  })
})
