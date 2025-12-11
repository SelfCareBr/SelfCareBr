import { SlideOver } from '@frontend/web/ui'

import {
  UpdatePasswordForm,
  UpdatePasswordFormData,
} from '@/modules/users/components/update-password-form/update-password-form'

import { useUpdatePsychologistProfilePassword } from '../../hooks/use-update-psychologist-profile-password'

type UpdatePsychologistPasswordSlideOverProps = {
  isOpen: boolean
  onClose: () => void
}

export function UpdatePsychologistPasswordSlideOver({
  isOpen,
  onClose,
}: UpdatePsychologistPasswordSlideOverProps) {
  const { updatePsychologistProfilePassword, isLoading } = useUpdatePsychologistProfilePassword()

  const handleFormSubmit = async ({ newPassword }: UpdatePasswordFormData) => {
    await updatePsychologistProfilePassword({ password: newPassword })
    onClose()
  }

  return (
    <SlideOver
      isOpen={isOpen}
      onClose={onClose}
      title="Atualizar Senha"
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => {
        if (e.code === 'space') e.stopPropagation()
      }}
    >
      <UpdatePasswordForm
        submitTitle="Atualizar"
        isLoading={isLoading}
        onDismiss={onClose}
        onSubmit={handleFormSubmit}
      />
    </SlideOver>
  )
}
