import { SlideOver } from '@frontend/web/ui'

import { useCreateUser } from '@/modules/users/hooks/use-create-user'

import { UserForm, FormDataUser } from '../user-form/user-form'

export type CreateUserSlideOverProps = {
  onClose: () => void
  isOpen: boolean
}

export function CreateUserSlideOver({ isOpen, onClose }: CreateUserSlideOverProps) {
  const { createUser, isLoading } = useCreateUser()

  const handleFormSubmit = async (data: FormDataUser) => {
    try {
      await createUser({ ...data, phone: '55' + data.phone })

      onClose()
    } catch {}
  }

  return (
    <SlideOver isOpen={isOpen} onClose={onClose} title="Adicionar Usuário">
      <UserForm
        isLoading={isLoading}
        onClose={onClose}
        onSubmit={handleFormSubmit}
        submitTitle="Adicionar"
      />
    </SlideOver>
  )
}
