import { phoneMask } from './phone-mask'

describe(phoneMask.apply.name, () => {
  test('deve mascarar corretamente um número de telefone', () => {
    const phoneNumber = '21993794094'

    expect(phoneMask.apply(phoneNumber)).toBe('(21) 99379-4094')
  })
})
