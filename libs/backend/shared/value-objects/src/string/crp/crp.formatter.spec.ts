import { crpFormatter } from './crp.formatter'

describe('Value Object - CRP formatter', () => {
  test('remove prefix and normalize spaces', () => {
    expect(crpFormatter('CRP 06/12345')).toBe('06/12345')
    expect(crpFormatter(' crp    06/123456  ')).toBe('06/123456')
  })

  test('keep hyphen and uppercase state', () => {
    expect(crpFormatter('06/12345-sp')).toBe('06/12345-SP')
  })

  test('normalize with scattered spaces and hyphen', () => {
    expect(crpFormatter(' 06 / 12345 - sp ')).toBe('06/12345-SP')
  })
})
