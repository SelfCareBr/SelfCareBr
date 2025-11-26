import { isFunction } from '@frontend/common/utils'
import { Dialog } from '@frontend/web/ui'

import { useRemoveUser } from '@/modules/users/hooks/use-remove-user'

export type DeactivateUserDialogProps = {
  isOpen: boolean
  userId: string | undefined
  onClose: () => void
  onConfirm?: () => void
}

export function DeactivateUserDialog({
  isOpen,
  onClose,
  onConfirm,
  userId,
}: DeactivateUserDialogProps) {
  const { removeUser, isLoading } = useRemoveUser()

  const deactivate = async () => {
    await removeUser({ userId: userId ?? '' })

    onClose()

    if (isFunction(onConfirm)) onConfirm()
  }

  return (
    <Dialog isOpen={isOpen} onClose={onClose} className="w-[28rem]">
      <Dialog.Title>Deletar Usuário</Dialog.Title>

      <Dialog.Message>
        <>
          <p className="pt-4">Tem certeza que deseja deletar o usuário Lorem Ipsum?</p>

          <p className="pt-4">Essa é uma ação irreversível.</p>
        </>
      </Dialog.Message>

      <Dialog.Actions>
        <Dialog.Button onClick={onClose} color="dark-gray" mode="outlined">
          Cancelar
        </Dialog.Button>

        <Dialog.Button isLoading={isLoading} onClick={deactivate} color="destructive">
          Deletar Usuário
        </Dialog.Button>
      </Dialog.Actions>
    </Dialog>
  )
}
