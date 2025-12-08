import { AvatarComponent, AvatarProps } from '@frontend/web/ui'

import { useAuth } from '@/modules/auth/presentation/contexts/authentication-context'
import { useLoggedPsychologist } from '@/modules/psychologists/hooks/use-logged-psychologist'

import { useLoggedUser } from '../../hooks/use-logged-user'

type LoggedUserAvatarInheritedProps = Omit<AvatarProps, 'name' | 'src'>

export type LoggedUserAvatarProps = LoggedUserAvatarInheritedProps

export function LoggedUserAvatar(props: LoggedUserAvatarProps) {
  const { account } = useAuth()
  const { user } = useLoggedUser()
  const { psychologist } = useLoggedPsychologist()

  const displayName =
    account?.type === 'psychologist'
      ? (psychologist?.name ?? account.psychologist.name)
      : (user?.name ?? account?.user?.name)

  const avatarSrc =
    account?.type === 'psychologist'
      ? (psychologist?.avatar ?? account.psychologist.avatar ?? undefined)
      : (user?.avatar ?? undefined)

  return <AvatarComponent {...props} name={displayName} src={avatarSrc} />
}
