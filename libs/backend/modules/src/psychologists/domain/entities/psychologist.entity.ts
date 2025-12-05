import { appConfig } from '@backend/shared/config'
import { AggregateRoot, EntityConstructor } from '@backend/shared/entity'
import {
  DeletedAt,
  Description,
  Email,
  ImageName,
  Password,
  PersonName,
  Phone,
  Currency,
  Crp,
  Specialty,
  FilePath,
  Jwt,
  Uuid,
} from '@backend/shared/value-objects'

import {
  PsychologistAvailability,
  PsychologistAvailabilityPresentation,
} from './psychologist-availability.entity'

export type PsychologistProps = {
  name: PersonName
  email: Email | null
  phone: Phone
  password: Password
  crp: Crp
  avatar: ImageName | null
  bio: Description | null
  specialties: Specialty[]
  pricePerSession: Currency
  availabilities: PsychologistAvailability[]
  deletedAt: DeletedAt | null
  refreshToken: Jwt | null
  walletId: Uuid
}

export type PsychologistPresentation = {
  id: string
  name: string
  email: string | null
  phone: string
  password: string
  crp: string
  avatar: string | null
  bio: string | null
  specialties: string[]
  pricePerSession: number
  availabilities: PsychologistAvailabilityPresentation[]
  createdAt: string
  updatedAt: string
  deletedAt: string | null
  refreshToken: string | null
  walletId: string
}

export class Psychologist extends AggregateRoot<PsychologistProps> {
  private constructor({ props, id, createdAt, updatedAt }: EntityConstructor<PsychologistProps>) {
    super({ props, id, createdAt, updatedAt })
  }

  get name() {
    return this.props.name.value
  }

  get email() {
    return this.props.email?.value ?? null
  }

  get phone() {
    return this.props.phone.value
  }

  get password() {
    return this.props.password.value
  }

  get crp() {
    return this.props.crp.value
  }

  get avatar() {
    return this.props.avatar?.value ?? null
  }

  get avatarFolder() {
    return FilePath.create(appConfig.storage.folders.psychologists.avatar).value as FilePath
  }

  get bio() {
    return this.props.bio?.value ?? null
  }

  get specialties() {
    return this.props.specialties.map((s) => s.value)
  }

  get pricePerSession() {
    return this.props.pricePerSession.value
  }

  get availabilities() {
    return this.props.availabilities.map((availability) => availability.toPresentation())
  }

  get deletedAt() {
    return this.props.deletedAt
  }

  get refreshToken() {
    return this.props.refreshToken?.value ?? null
  }

  get walletId() {
    return this.props.walletId.value
  }

  toPresentation(): PsychologistPresentation {
    return {
      id: this.id.value,
      name: this.name,
      email: this.email,
      phone: this.phone,
      password: this.password,
      crp: this.crp,
      avatar: this.avatar,
      bio: this.bio,
      specialties: this.specialties,
      pricePerSession: this.pricePerSession,
      availabilities: this.availabilities,
      refreshToken: this.refreshToken,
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

  updatePhone(newPhone: Phone): void {
    this.props.phone = newPhone
    this.updated()
  }

  updateCrp(newCrp: Crp): void {
    this.props.crp = newCrp
    this.updated()
  }

  updateAvatar(newAvatar: ImageName | null): void {
    this.props.avatar = newAvatar
    this.updated()
  }

  updateBio(newBio: Description | null): void {
    this.props.bio = newBio
    this.updated()
  }

  updateSpecialties(newSpecialties: Specialty[]): void {
    this.props.specialties = newSpecialties
    this.updated()
  }

  updatePricePerSession(newPrice: Currency): void {
    this.props.pricePerSession = newPrice
    this.updated()
  }

  updateAvailabilities(newAvailabilities: PsychologistAvailability[]): void {
    this.props.availabilities = newAvailabilities
    this.updated()
  }

  updatePassword(newPassword: Password) {
    this.props.password = newPassword
    this.updated()
  }

  delete() {
    this.props.deletedAt = DeletedAt.create(new Date()).value as DeletedAt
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

  public static create({
    props,
    id,
    createdAt,
    updatedAt,
  }: EntityConstructor<PsychologistProps>): Psychologist {
    const psychologist = new Psychologist({
      props: {
        name: props.name,
        email: props.email,
        phone: props.phone,
        password: props.password,
        crp: props.crp,
        avatar: props.avatar,
        bio: props.bio,
        specialties: props.specialties,
        pricePerSession: props.pricePerSession,
        availabilities: props.availabilities,
        deletedAt: props.deletedAt,
        refreshToken: props.refreshToken,
        walletId: props.walletId,
      },
      id,
      createdAt,
      updatedAt,
    })
    return psychologist
  }
}
