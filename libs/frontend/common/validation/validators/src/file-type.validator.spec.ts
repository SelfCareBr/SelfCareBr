import { FileTypeValidator } from './file-type.validator'
describe(FileTypeValidator.name, () => {
  test('deve retornar erro se a imagem ultrapassa 10Mb', () => {
    const file = new File([new ArrayBuffer(10485760)], 'johnAda.jpeg', {
      type: 'image/jpeg',
      lastModified: new Date().getTime(),
    })

    const fileTypeValidator = new FileTypeValidator('avatar')
    const errors = fileTypeValidator.validate({ avatar: file })
    expect(errors).toBeInstanceOf(Error)
  })

  test('deve aceitar imagem abaixo de 10Mb', () => {
    const file = new File([new ArrayBuffer(5760)], 'johnAda.jpeg', {
      type: 'image/jpeg',
      lastModified: new Date().getTime(),
    })

    const fileTypeValidator = new FileTypeValidator('avatar')
    const result = fileTypeValidator.validate({ avatar: file })
    expect(result).toBeNull()
  })
})
