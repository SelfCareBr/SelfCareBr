import { crpFormatter } from './crp.formatter'

describe('Value Object - CRP formatter', () => {
  test('remove prefix, separators and keep only digits', () => {
    expect(crpFormatter('CRP 06/12345')).toBe('0612345')
    expect(crpFormatter(' crp    06/123456  ')).toBe('06123456')
  })

  test('strip hyphen and state letters', () => {
    expect(crpFormatter('06/12345-sp')).toBe('0612345')
  })

  test('normalize with scattered spaces and hyphen', () => {
    expect(crpFormatter(' 06 / 12345 - sp ')).toBe('0612345')
  })
})
