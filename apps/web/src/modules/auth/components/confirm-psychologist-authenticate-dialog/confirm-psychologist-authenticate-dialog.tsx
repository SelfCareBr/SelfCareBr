import { Dialog } from '@frontend/web/ui'

import { CodeConfirmationForm } from '../../../shared/presentation/components/confirmation-code-form'
import { useConfirmPsychologistSignIn } from '../../hooks/use-confirm-psychologist-sign-in'
import { usePsychologistSignIn } from '../../hooks/use-psychologist-sign-in'
import { ConfirmPsychologistSignInUseCaseOutputSuccess } from '../../use-cases/confirm-psychologist-signin/confirm-psychologist-signin-use-case.interface'

type ConfirmPsychologistAuthenticateProps = {
  isOpen: boolean
  onClose: () => void
  onConfirm: (accountModel: ConfirmPsychologistSignInUseCaseOutputSuccess) => void
  crp: string
  phone: string
  password: string
}

export function ConfirmPsychologistAuthenticateDialog({
  isOpen,
  onClose,
  onConfirm,
  crp,
  phone,
  password,
}: ConfirmPsychologistAuthenticateProps) {
  const { confirmSignInMutation, isLoading } = useConfirmPsychologistSignIn()

  const { signInMutation } = usePsychologistSignIn()

  const handleConfirmSignIn = async ({ confirmationCode }: { confirmationCode: string }) => {
    const result = await confirmSignInMutation({ confirmationCode, crp })
    if (result.isLeft()) return

    onConfirm(result.value)
  }

  const handleResend = async () => {
    const result = await signInMutation({ crp, password })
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
