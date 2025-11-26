export type AccountModel = {
  accessToken: string
  refreshToken: string
  user: {
    id: string
    name: string
    avatar: string | null
    cpf: string
    createdAt: string
    createdByUser: {
      id: string
      name: string
    } | null
  }
}

export const baseAccountModel: AccountModel = {
  refreshToken: '',
  accessToken: '',
  user: {
    avatar: '',
    cpf: '',
    createdAt: '',
    createdByUser: {
      id: '',
      name: '',
    },
    id: '',
    name: '',
  },
}
