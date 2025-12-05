import { appConfig } from '@backend/shared/config'
import { AggregateRoot, EntityConstructor } from '@backend/shared/entity'
import {
  Cpf,
  DeletedAt,
  Email,
  FilePath,
  ImageName,
  Jwt,
  Password,
  PersonName,
  Phone,
  Uuid,
} from '@backend/shared/value-objects'

export type UserProps = {
  name: PersonName
  cpf: Cpf
  phone: Phone
  password: Password
  email: Email | null
  avatar: ImageName | null
  refreshToken: Jwt | null
  createdByUserId: Uuid | null
  walletId: Uuid
  deletedAt: DeletedAt | null
}

export type UserPresentation = {
  id: string
  name: string
  cpf: string
  phone: string
  password: string
  email: string | null
  avatar: string | null
  refreshToken: string | null
  createdByUserId: string | null
  walletId: string
  createdAt: string
  updatedAt: string
  deletedAt: string | null
}

export class User extends AggregateRoot<UserProps> {
  private constructor({ props, id, createdAt, updatedAt }: EntityConstructor<UserProps>) {
    super({ props, id, createdAt, updatedAt })
  }

  get name() {
    return this.props.name.value
  }

  get cpf() {
    return this.props.cpf.value
  }

  get password() {
    return this.props.password.value
  }

  get email() {
    return this.props.email?.value ?? null
  }

  get avatar() {
    return this.props.avatar?.value ?? null
  }

  get refreshToken() {
    return this.props.refreshToken?.value ?? null
  }

  get createdByUserId() {
    return this.props.createdByUserId?.value ?? null
  }

  get walletId() {
    return this.props.walletId.value
  }

  get phone() {
    return this.props.phone.value
  }

  get avatarFolder() {
    return FilePath.create(appConfig.storage.folders.users.avatar).value as FilePath
  }

  get deletedAt() {
    return this.props.deletedAt
  }

  delete() {
    this.props.deletedAt = DeletedAt.create(new Date()).value as DeletedAt
    this.updated()
  }

  toPresentation(): UserPresentation {
    return {
      id: this.id.value,
      name: this.name,
      cpf: this.cpf,
      phone: this.phone,
      password: this.password,
      email: this.email,
      avatar: this.avatar,
      refreshToken: this.refreshToken,
      createdByUserId: this.createdByUserId,
      walletId: this.walletId,
      createdAt: this.createdAt.value.toISOString(),
      updatedAt: this.updatedAt.value.toISOString(),
      deletedAt: this.deletedAt?.value.toISOString() ?? null,
    }
  }

  updateName(newName: PersonName): void {
    this.props.name = newName
    this.updated()
  }

  updateEmail(newEmail: Email | null): void {
    this.props.email = newEmail
    this.updated()
  }

  updateCpf(newCpf: Cpf): void {
    this.props.cpf = newCpf
    this.updated()
  }

  updatePhone(newPhone: Phone): void {
    this.props.phone = newPhone
    this.updated()
  }

  updateAvatar(newAvatar: ImageName): void {
    this.props.avatar = newAvatar
    this.updated()
  }

  updatePassword(newPassword: Password) {
    this.props.password = newPassword
    this.updated()
  }

  changeRefreshToken(refreshToken: Jwt | null) {
    this.props.refreshToken = refreshToken
    this.updated()
  }

  linkWallet(walletId: Uuid) {
    this.props.walletId = walletId
    this.updated()
  }

  public static create({ props, id, createdAt, updatedAt }: EntityConstructor<UserProps>): User {
    const user = new User({
      props: {
        name: props.name,
        cpf: props.cpf,
        phone: props.phone,
        email: props.email,
        password: props.password,
        avatar: props.avatar,
        refreshToken: props.refreshToken,
        createdByUserId: props.createdByUserId,
        walletId: props.walletId,
        deletedAt: props.deletedAt,
      },
      id,
      createdAt,
      updatedAt,
    })
    return user
  }
}
