import { ValueObjectValueInvalidError } from '../../value-object-value-invalid.error'
import { CodeConfirmationRecipient } from './code-confirmation-recipient.vo'

const VALID_EMAIL = 'valid@email.com'
const INVALID_EMAIL = 'johndoe@mail'
const VALID_PHONE_UNFORMATTED = '+55(99)99999-9999'
const VALID_PHONE_FORMATTED = '5599999999999'
const INVALID_PHONE = '99(99)99999-9999'

describe('Value object - CodeConfirmationRecipient', () => {
  test('Deve aceitar um email válido', () => {
    const codeConfirmationRecipientOrError = CodeConfirmationRecipient.create(VALID_EMAIL)

    expect(codeConfirmationRecipientOrError.isRight()).toBeTruthy()
    expect(codeConfirmationRecipientOrError.value).toBeInstanceOf(CodeConfirmationRecipient)

    const codeConfirmationRecipient =
      codeConfirmationRecipientOrError.value as CodeConfirmationRecipient
    expect(codeConfirmationRecipient.value).toEqual(VALID_EMAIL)
    expect(codeConfirmationRecipient.getRecipientType()).toBe('email')
  })

  test('Deve aceitar telefones válidos', () => {
    const codeConfirmationRecipientOrError =
      CodeConfirmationRecipient.create(VALID_PHONE_UNFORMATTED)
    expect(codeConfirmationRecipientOrError.isRight()).toBeTruthy()
    expect(codeConfirmationRecipientOrError.value).toBeInstanceOf(CodeConfirmationRecipient)

    const codeConfirmationRecipient =
      codeConfirmationRecipientOrError.value as CodeConfirmationRecipient
    expect(codeConfirmationRecipient.value).toEqual(VALID_PHONE_FORMATTED)
    expect(codeConfirmationRecipient.getRecipientType()).toBe('phone')
  })

  test('Não deve aceitar emails inválidos', () => {
    const codeConfirmationRecipientOrError = CodeConfirmationRecipient.create(INVALID_EMAIL)

    expect(codeConfirmationRecipientOrError.isLeft()).toBeTruthy()
    expect(codeConfirmationRecipientOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um codeConfirmationRecipient que não seja uma string', () => {
    const codeConfirmationRecipientOrError = CodeConfirmationRecipient.create(33333 as any)

    expect(codeConfirmationRecipientOrError.isLeft()).toBeTruthy()
    expect(codeConfirmationRecipientOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve aceitar telefones inválidos', () => {
    const codeConfirmationRecipientOrError = CodeConfirmationRecipient.create(INVALID_PHONE)

    expect(codeConfirmationRecipientOrError.isLeft()).toBeTruthy()
    expect(codeConfirmationRecipientOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Não deve criar um telefone que não seja uma string', () => {
    const codeConfirmationRecipientOrError = CodeConfirmationRecipient.create(32123125 as any)

    expect(codeConfirmationRecipientOrError.isLeft()).toBeTruthy()
    expect(codeConfirmationRecipientOrError.value).toBeInstanceOf(ValueObjectValueInvalidError)
  })

  test('Deve formatar pra string corretamente', () => {
    const codeConfirmationRecipientOrError = CodeConfirmationRecipient.create(VALID_EMAIL)

    expect(codeConfirmationRecipientOrError.isRight()).toBeTruthy()
    expect(codeConfirmationRecipientOrError.value).toBeInstanceOf(CodeConfirmationRecipient)

    const email = codeConfirmationRecipientOrError.value as CodeConfirmationRecipient

    expect(email.toString()).toEqual(VALID_EMAIL)
  })
})
