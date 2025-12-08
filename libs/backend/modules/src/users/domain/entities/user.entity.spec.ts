import {
  Cpf,
  CreatedAt,
  Email,
  ImageName,
  Jwt,
  Password,
  PersonName,
  Phone,
  UpdatedAt,
  Uuid,
} from '@backend/shared/value-objects'

import { User, UserProps, createFakeUser } from '.'

const VALID_ID = Uuid.create('f9386f18-ebdd-4694-ad29-4247b3743b14').value as Uuid
const VALID_CREATED_AT = CreatedAt.create(new Date()).value as CreatedAt
const VALID_UPDATED_AT = UpdatedAt.create(new Date()).value as UpdatedAt

describe('Entity - User', () => {
  let props: UserProps

  const name = PersonName.create('Valid Name').value as PersonName
  const cpf = Cpf.create('019.717.526-06').value as Cpf
  const password = Password.create('validpassword1').value as Password
  const phone = Phone.create('5599999999999').value as Phone
  const email = Email.create('valid@mail.com').value as Email
  const avatar = ImageName.create('user.jpg').value as ImageName
  const refreshToken = Jwt.create(
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE2NTI2NjI2MjIsImV4cCI6MTY1MjY2MzUyMiwic3ViIjoiZDFmNTk0MjUtMzA5Zi00YmJlLWFiNTItMGVhYWM2YzE3YWI1In0.fv5JLREzTZd5W8ufBDg3bojkhK6bPcY675KHKgU__yA'
  ).value as Jwt
  const createdByUserId = Uuid.create('f9386f18-ebdd-4694-ad29-4247b3743b14').value as Uuid
  const walletId = Uuid.create('aaaaaaaa-1111-2222-3333-aaaaaaaaaaaa').value as Uuid
  const deletedAt = null

  beforeEach(() => {
    props = {
      name,
      cpf,
      password,
      avatar,
      refreshToken,
      phone,
      email,
      deletedAt,
      createdByUserId,
      walletId,
    }
  })

  test('Constructor sem dados para a abstract entity', () => {
    const user = User.create({
      id: null,
      props,
      createdAt: null,
      updatedAt: null,
    })

    expect(user.id).toBeDefined()
    expect(user.createdAt).toBeDefined()
    expect(user.updatedAt).toBeDefined()
    expect(user.name).toEqual(props.name.value)
    expect(user.cpf).toEqual(props.cpf.value)
    expect(user.phone).toEqual(props.phone.value)
    expect(user.password).toEqual(props.password.value)
    expect(user.avatar).toEqual(props.avatar?.value ?? null)
    expect(user.refreshToken).toEqual(props.refreshToken?.value ?? null)
    expect(user.createdByUserId).toEqual(props.createdByUserId?.value ?? null)
    expect(user.walletId).toEqual(props.walletId.value)
    expect(user.email).toEqual(props.email?.value ?? null)
    expect(user.deletedAt).toEqual(props.deletedAt)
  })

  test('Constructor com dados para a abstract entity', () => {
    const user = User.create({
      props,
      id: VALID_ID,
      createdAt: VALID_CREATED_AT,
      updatedAt: VALID_UPDATED_AT,
    })

    expect(user.id).toEqual(VALID_ID)
    expect(user.createdAt).toEqual(VALID_CREATED_AT)
    expect(user.updatedAt).toEqual(VALID_UPDATED_AT)
    expect(user.name).toEqual(props.name.value)
    expect(user.cpf).toEqual(props.cpf.value)
    expect(user.phone).toEqual(props.phone.value)
    expect(user.password).toEqual(props.password.value)
    expect(user.avatar).toEqual(props.avatar?.value ?? null)
    expect(user.refreshToken).toEqual(props.refreshToken?.value ?? null)
    expect(user.createdByUserId).toEqual(props.createdByUserId?.value ?? null)
    expect(user.walletId).toEqual(props.walletId.value)
    expect(user.email).toEqual(props.email?.value ?? null)
    expect(user.deletedAt).toEqual(props.deletedAt)
  })

  test('toPresentation', async () => {
    const user = createFakeUser()

    const result = user.toPresentation()

    expect(result).toEqual({
      id: user.id.value,
      name: user.name,
      cpf: user.cpf,
      phone: user.phone,
      password: user.password,
      avatar: user.avatar,
      refreshToken: user.refreshToken,
      createdByUserId: user.createdByUserId,
      walletId: user.walletId,
      email: user.email,
      createdAt: user.createdAt.value.toISOString(),
      updatedAt: user.updatedAt.value.toISOString(),
      deletedAt: user.deletedAt?.value ?? null,
    })
  })

  test('changeRefreshToken', () => {
    const user = createFakeUser()

    expect(user.refreshToken).toEqual(null)

    const refreshToken = Jwt.create(
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpYXQiOjE2NTI2NjI2MjIsImV4cCI6MTY1MjY2MzUyMiwic3ViIjoiZDFmNTk0MjUtMzA5Zi00YmJlLWFiNTItMGVhYWM2YzE3YWI1In0.fv5JLREzTZd5W8ufBDg3bojkhK6bPcY675KHKgU__yA'
    ).value as Jwt
    user.changeRefreshToken(refreshToken)

    expect(user.refreshToken).toEqual(refreshToken.value)
  })

  test('updateName', () => {
    const user = createFakeUser({ name: 'Old Name' })

    const newName = PersonName.create('New Name').value as PersonName
    user.updateName(newName)

    expect(user.name).toEqual(newName.value)
  })

  test('updateEmail', () => {
    const user = createFakeUser({ email: 'example@email.com' })

    const newEmail = Email.create('new_email@email.com').value as Email

    user.updateEmail(newEmail)

    expect(user.email).toEqual(newEmail.value)
  })

  test('updateCpf', () => {
    const user = createFakeUser({ cpf: '15911046024' })

    expect(user.cpf).toEqual('15911046024')

    const newCpf = Cpf.create('55794867078').value as Cpf
    user.updateCpf(newCpf)

    expect(user.cpf).toEqual(newCpf.value)
  })

  test('updatePhone', () => {
    const user = createFakeUser()

    const newPhone = Phone.create('5537996690461').value as Phone

    user.updatePhone(newPhone)

    expect(user.phone).toEqual(newPhone.value)
  })

  test('updateAvatar', () => {
    const user = createFakeUser({ avatar: 'valid_avatar.png' })

    expect(user.avatar).toEqual('valid_avatar.png')

    const newAvatar = ImageName.create('other_valid_avatar.png').value as ImageName
    user.updateAvatar(newAvatar)

    expect(user.avatar).toEqual(newAvatar.value)
  })

  test('updatePassword', () => {
    const user = createFakeUser({ password: 'validPassword1' })

    expect(user.password).toEqual('validPassword1')

    const newPassword = Password.create('otherPassword1').value as Password
    user.updatePassword(newPassword)

    expect(user.password).toEqual(newPassword.value)
  })

  test('delete', () => {
    const user = createFakeUser()

    user.delete()

    expect(user.deletedAt).toBeDefined()
  })
})
