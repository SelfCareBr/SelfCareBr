import { phoneFormatter } from './phone.formatter'

describe('phoneFormatter', () => {
  test('Deve remover espaços extras e caracteres não numéricos e adicionar DDI 55 se não existir', () => {
    const phone = ' +99 (`9$9) 99abc999-999*9 '
    const formattedPhone = phoneFormatter(phone)

    expect(formattedPhone).toEqual('559999999999999')
  })

  test('Deve adicionar 55 quando o número não tiver DDI', () => {
    const phone = '(37) 99999-9999'
    const formattedPhone = phoneFormatter(phone)
    expect(formattedPhone).toEqual('5537999999999')
  })

  test('Não deve duplicar 55 quando o número já começar com 55', () => {
    const phone = '55 37 99999-9999'
    const formattedPhone = phoneFormatter(phone)
    expect(formattedPhone).toEqual('5537999999999')
  })

  test('Não deve duplicar 55 quando vier com +55', () => {
    const phone = '+55 (37) 99999-9999'
    const formattedPhone = phoneFormatter(phone)
    expect(formattedPhone).toEqual('5537999999999')
  })

  test('Deve retornar string vazia quando não houver dígitos', () => {
    const phone = '   +--() '
    const formattedPhone = phoneFormatter(phone)
    expect(formattedPhone).toEqual('')
  })
})
