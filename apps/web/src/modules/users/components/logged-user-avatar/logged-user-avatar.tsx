import { AvatarComponent, AvatarProps } from '@frontend/web/ui'

import { useLoggedUser } from '../../hooks/use-logged-user'

type LoggedUserAvatarInheritedProps = Omit<AvatarProps, 'name' | 'src'>

export type LoggedUserAvatarProps = LoggedUserAvatarInheritedProps

export function LoggedUserAvatar(props: LoggedUserAvatarProps) {
  const { user } = useLoggedUser()

  return <AvatarComponent {...props} name={user?.name} src={user?.avatar} />
}
