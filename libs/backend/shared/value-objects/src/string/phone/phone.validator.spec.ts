import { isPhoneValid } from './phone.validator'
import { ANONYMIZED_PHONE } from './phone.vo'

const validPhone = ['+55(99)99999-9999', '  +55 (99) 9 9999-9999 ', '5599999999999']
const invalidPhone = [
  '+54(99)99999-9999',
  '+55(20)99999-9999',
  '+56(99)99999-9999',
  '+5(99)99999-9999',
  '+(99)99999-9999',
  '+555(99)99999-9999',
  '+55(10)99999-9999',
  '+55(01)99999-9999',
  '+55(02)99999-9999',
  '+55(03)99999-9999',
  '+55(04)99999-9999',
  '+55(05)99999-9999',
  '+55(06)99999-9999',
  '+55(07)99999-9999',
  '+55(08)99999-9999',
  '+55(09)99999-9999',
  '+55(99)999-9999',
  '+55(99)-9999',
  '+55(99)9999-999',
  '+55(99)9999-',
  '+55(99)9@99-9999',
  '+55(99)9u99-9999',
]

describe('Phone Validator', () => {
  test('Deve aceitar um telefone anonimizado', () => {
    expect(isPhoneValid(ANONYMIZED_PHONE)).toBeTruthy()
  })

  test.each(validPhone)('Deve aceitar um valor de telefone válido', function (phone) {
    expect(isPhoneValid(phone)).toBeTruthy()
  })

  test.each(invalidPhone)('Não deve aceitar um valor de telefone inválido', function (phone) {
    expect(isPhoneValid(phone)).toBeFalsy()
  })
})
