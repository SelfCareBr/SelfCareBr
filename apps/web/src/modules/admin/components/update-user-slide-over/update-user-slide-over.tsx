import { SlideOver } from '@frontend/web/ui'

import { useUpdateUser } from '@/modules/users/hooks/use-update-user'
import { UserModel } from '@/modules/users/models/user'

import { UserForm, FormDataUser } from '../user-form/user-form'

export type UpdateUserSlideOverProps = {
  onClose: () => void
  isOpen: boolean
  user?: UserModel | undefined
}

export function UpdateUserSlideOver({ isOpen, onClose, user }: UpdateUserSlideOverProps) {
  const { updateUser, isLoading } = useUpdateUser()

  const submit = async (data: FormDataUser) => {
    if (!user) return

    await updateUser({
      ...data,
      userId: user?.id ?? '',
      phone: '55' + data.phone,
    })

    onClose()
  }

  const phone = user?.phone?.length === 13 ? user?.phone.slice(2) : user?.phone

  const { avatar } = user ?? ({} as UserModel)

  return (
    <SlideOver isOpen={isOpen} onClose={onClose} title="Atualizar Usuário">
      <UserForm
        isLoading={isLoading}
        onClose={onClose}
        onSubmit={submit}
        submitTitle="Atualizar"
        values={{
          name: user?.name ?? '',
          email: user?.email ?? '',
          cpf: user?.cpf ?? '',
          phone,
        }}
        avatarUri={avatar ? avatar : undefined}
      />
    </SlideOver>
  )
}
