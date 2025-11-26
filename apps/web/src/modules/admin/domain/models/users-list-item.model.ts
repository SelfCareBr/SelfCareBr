export type UsersListItemModel = {
  id: string
  name: string
  createdAt: string
  createdByUser: {
    name: string
    id: string
  }
  avatar: string
}
