import { AvatarComponent, AvatarProps } from '@frontend/web/ui'

import { useAuth } from '@/modules/auth/presentation/contexts/authentication-context'

import { useLoggedUser } from '../../hooks/use-logged-user'

type LoggedUserAvatarInheritedProps = Omit<AvatarProps, 'name' | 'src'>

export type LoggedUserAvatarProps = LoggedUserAvatarInheritedProps

export function LoggedUserAvatar(props: LoggedUserAvatarProps) {
  const { account } = useAuth()
  const { user } = useLoggedUser()

  const displayName =
    account?.type === 'psychologist'
      ? account.psychologist.name
      : (user?.name ?? account?.user?.name)

  const avatarSrc =
    account?.type === 'psychologist' ? account.psychologist.avatar : (user?.avatar ?? undefined)

  return <AvatarComponent {...props} name={displayName} src={avatarSrc} />
}
