import { phoneToString } from './phone.to-string'

describe('phoneToString', () => {
  test('Deve transformar em string no formato de telefone com valores válidos', () => {
    const phoneString = phoneToString('5537996690461')
    expect(phoneString).toEqual('+55 (37) 99669-0461')
  })
})
