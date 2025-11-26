import { phoneFormatter } from './phone.formatter'

describe('Phone formatter', () => {
  test('Deve remover espaços extras e caracteres não numéricos', () => {
    const phone = ' +99 (`9$9) 99abc999-999*9 '
    const formattedPhone = phoneFormatter(phone)
    expect(formattedPhone).toEqual('9999999999999')
  })
})
