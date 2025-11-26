import { CnpjValidator } from './cnpj.validator'

const VALID_CNPJS = ['46.848.964/0001-95', '47.741.008/0001-72', '46848964000195']

const INVALID_CNPJS = [
  '00.000.000/0000-0',
  '00.000.000/0000-00',
  '11.111.111/1111-11',
  '22.222.222/2222-22',
  '33.333.333/3333-33',
  '44.444.444/4444-44',
  '55.555.555/5555-55',
  '66.666.666/6666-66',
  '77.777.777/7777-77',
  '88.888.888/8888-88',
  '99.999.999/9999-99',
  '46.848.964/0001-99',
]

describe(CnpjValidator.name, () => {
  test.each(VALID_CNPJS)('Deve validar um cnpj válido', function (cnpj) {
    const cnpjValidator = new CnpjValidator('cnpj')
    const errors = cnpjValidator.validate({ cnpj })
    expect(errors).toBeNull()
  })

  test.each(INVALID_CNPJS)('Não deve validar um cnpj inválido', function (cnpj) {
    const cnpjValidator = new CnpjValidator('cnpj')
    const errors = cnpjValidator.validate({ cnpj })
    expect(errors).toBeInstanceOf(Error)
  })
})
