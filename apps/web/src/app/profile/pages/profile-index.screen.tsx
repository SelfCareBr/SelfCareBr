import { useAuth } from '@/modules/auth/presentation/contexts/authentication-context'

import { PsychologistAccountProfileScreen } from './psychologist-profile.screen'
import { ProfileScreen } from './profile.screen'

export function ProfileIndexScreen() {
  const { account } = useAuth()

  if (account?.type === 'psychologist') return <PsychologistAccountProfileScreen />

  return <ProfileScreen />
}
