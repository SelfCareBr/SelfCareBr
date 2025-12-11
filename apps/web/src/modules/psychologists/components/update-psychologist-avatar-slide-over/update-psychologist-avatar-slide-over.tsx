import { SlideOver } from '@frontend/web/ui'

import { AvatarProfileForm } from '@/modules/users/components/avatar-profile-form/avatar-profile-form'
import { AvatarProfileFormDataSubmitOutput } from '@/modules/users/components/avatar-profile-form/avatar-profile-form'

import { useLoggedPsychologist } from '../../hooks/use-logged-psychologist'
import { useUpdatePsychologistProfileAvatar } from '../../hooks/use-update-psychologist-profile-avatar'

type UpdatePsychologistAvatarSlideOverProps = {
  isOpen: boolean
  onClose: () => void
}

export function UpdatePsychologistAvatarSlideOver({
  isOpen,
  onClose,
}: UpdatePsychologistAvatarSlideOverProps) {
  const { psychologist } = useLoggedPsychologist()
  const { updatePsychologistProfileAvatar, isLoading } = useUpdatePsychologistProfileAvatar()

  const handleSubmit = async (data: AvatarProfileFormDataSubmitOutput) => {
    if (!psychologist) return

    try {
      await updatePsychologistProfileAvatar({
        ...data,
        psychologistId: psychologist.id,
      })
      onClose()
    } catch {}
  }

  return (
    <SlideOver isOpen={isOpen} onClose={onClose} title="Atualizar Foto">
      <AvatarProfileForm
        submitTitle="Atualizar"
        onSubmit={handleSubmit}
        onClose={onClose}
        avatarUri={psychologist?.avatar ?? undefined}
        isLoading={isLoading}
        avatarLabel="Foto do psicólogo"
      />
    </SlideOver>
  )
}
