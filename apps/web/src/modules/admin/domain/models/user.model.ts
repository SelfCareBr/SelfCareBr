export type UserModel = {
  id: string
  name: string
  createdAt: string
  createdByUser: {
    id: string
    name: string
  }
  cityPermissions: UserPermission[]
  establishmentPermissions: UserPermission[]
  usersPermissions: UserPermission[]
  categoryPermissions: UserPermission[]
  plansPermissions: UserPermission[]
  campaignPermissions: UserPermission[]
  helpPermissions: UserPermission[]
  bannersPermissions: UserPermission[]
  avatar: string
}

export type UserPermission = {
  id?: string
  resource:
    | 'cities'
    | 'establishments'
    | 'users'
    | 'categories'
    | 'plans'
    | 'campaign'
    | 'help'
    | 'banners'
  actions: UserCommonPermissionAction[]
}

export type UserCommonPermissionAction = 'create' | 'read' | 'update' | 'delete'
