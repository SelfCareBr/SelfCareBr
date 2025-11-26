import { Dialog } from '@frontend/web/ui'

import { CodeConfirmationForm } from '../../../shared/presentation/components/confirmation-code-form'
import { useConfirmSignIn } from '../../hooks/use-confirm-sign-in'
import { useUserSignIn } from '../../hooks/use-user-sign-in'
import { ConfirmSignInUseCaseOutputSuccess } from '../../use-cases/confirm-signin/confirm-signin-use-case.interface'

type ConfirmUserAuthenticateProps = {
  isOpen: boolean
  onClose: () => void
  onConfirm: (accountModel: ConfirmSignInUseCaseOutputSuccess) => void
  cpf: string
  phone: string
  password: string
}

export function ConfirmUserAuthenticateDialog({
  isOpen,
  onClose,
  onConfirm,
  cpf,
  phone,
  password,
}: ConfirmUserAuthenticateProps) {
  const { confirmSignInMutation, isLoading } = useConfirmSignIn()

  const { signInMutation } = useUserSignIn()

  const handleConfirmSignIn = async ({ confirmationCode }: { confirmationCode: string }) => {
    const result = await confirmSignInMutation({ confirmationCode, cpf })
    if (result.isLeft()) return

    onConfirm(result.value)
  }

  const handleResend = async () => {
    const result = await signInMutation({ cpf, password })
    if (result.isLeft()) return
  }

  return (
    <Dialog isOpen={isOpen} onClose={onClose} className="w-[38rem]">
      <Dialog.Title>Autenticação</Dialog.Title>

      <Dialog.Message>Para entrar, nos informe o código enviado no seu telefone.</Dialog.Message>

      <CodeConfirmationForm
        displayValue={phone}
        onResend={handleResend}
        onConfirm={handleConfirmSignIn}
        isLoading={isLoading}
        onCancel={onClose}
      />
    </Dialog>
  )
}
