import React from 'react'

import { SlideOver } from '@frontend/web/ui'

import { useLoggedUser } from '../../hooks/use-logged-user'
import { useUpdateAvatarProfile } from '../../hooks/use-update-avatar-profile'
import {
  AvatarProfileForm,
  AvatarProfileFormDataSubmitOutput,
} from '../avatar-profile-form/avatar-profile-form'

export type UpdateAvatarProfileSlideOverProps = {
  isOpen: boolean
  onClose: () => void
}

export function UpdateAvatarProfileSlideOver({
  isOpen,
  onClose,
}: UpdateAvatarProfileSlideOverProps) {
  const { user } = useLoggedUser()

  const { updateAvatarProfile, isLoading } = useUpdateAvatarProfile()

  const handleUpdateCompanySupplier = async (data: AvatarProfileFormDataSubmitOutput) => {
    if (!user || !user?.id) return

    try {
      await updateAvatarProfile({ ...data, userId: user?.id })
      onClose()
    } catch {}
  }

  return (
    <SlideOver isOpen={isOpen} onClose={onClose} title="Atualizar Foto">
      <AvatarProfileForm
        submitTitle="Atualizar"
        onSubmit={handleUpdateCompanySupplier}
        onClose={onClose}
        avatarUri={user?.avatarFile ?? user?.avatar}
        isLoading={isLoading}
      />
    </SlideOver>
  )
}
