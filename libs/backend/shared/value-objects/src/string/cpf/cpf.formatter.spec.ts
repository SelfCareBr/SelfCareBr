import { cpfFormatter } from './cpf.formatter'

describe('Cpf formatter', () => {
  test('Deve remover espaços extras e caracteres especiais', () => {
    const formattedCpf = cpfFormatter('759.759.280-95')
    expect(formattedCpf).toEqual('75975928095')
  })
})
