export type LoginRequest = { email: string; password: string }
export type LoginResponse = { accessToken: string }
export type CurrentUserResponse = { id: string; name: string; email: string }
export type UserDTO = { id: string; name: string; email: string }
export type ListUsersResponse = { data: UserDTO[]; total: number }
export type CreateUserRequest = { name: string; email: string; password: string }
export type CreateUserResponse = { id: string }
