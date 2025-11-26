import { Either } from '@shared/contracts'

import { UserModel } from '../../models/user'

export type ListUsersUseCaseSuccess = UserModel[]

export type ListUsersUseCaseError = Error

export interface ListUsersUseCaseInterface {
  execute(): Promise<Either<ListUsersUseCaseError, ListUsersUseCaseSuccess>>
}
