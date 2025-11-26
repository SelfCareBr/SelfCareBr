import { SlideOver } from '@frontend/web/ui'

import { useUpdateUserProfilePassword } from '../../hooks/use-update-user-profile-password'
import {
  UpdatePasswordForm,
  UpdatePasswordFormData,
} from '../update-password-form/update-password-form'

type UpdatePasswordSlideOverProps = {
  isOpen: boolean
  onClose: () => void
}

export function UpdatePasswordSlideOver({ isOpen, onClose }: UpdatePasswordSlideOverProps) {
  const { updateUserProfilePassword, isLoading } = useUpdateUserProfilePassword()

  const handleFormSubmit = async ({ newPassword }: UpdatePasswordFormData) => {
    await updateUserProfilePassword({ password: newPassword })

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
