import { useState } from 'react'

import { ValidationBuilder } from '@frontend/common/helpers/validation-builder'
import { ValidationComposite } from '@frontend/common/helpers/validation-composite'
import { useValidationResolver } from '@frontend/common/presentation/hooks'
import {
  ButtonComponent,
  Close,
  Eye,
  EyeOff,
  GoBackButton,
  IconButtonComponent,
  InputComponent,
  Lock,
  Person,
  TextField,
} from '@frontend/web/ui'
import { Controller, useForm } from 'react-hook-form'
import { FiChevronLeft } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import { useStep } from 'usehooks-ts'

import { useForgotPassword } from '@/modules/auth/hooks/use-forgot-password'
import { useForgotPasswordConfirm } from '@/modules/auth/hooks/use-forgot-password-confirm'
import { useForgotPasswordVerify } from '@/modules/auth/hooks/use-forgot-password-verify'
import type { AccountModel } from '@/modules/auth/models/account.model'
import { useAuth } from '@/modules/auth/presentation/contexts/authentication-context'
import { useToggleHidePassword } from '@/modules/auth/presentation/hooks/use-toggle-hide-password'
import { CodeConfirmationForm } from '@/modules/shared/presentation/components/confirmation-code-form'

const forgotPasswordValidation = ValidationComposite.build()

export function ForgotPasswordScreen() {
  const [currentStep, helpers] = useStep(3)
  const [cpfValue, setCpfValue] = useState('')
  const [phoneValue, setPhoneValue] = useState('')
  const [forgotTokenValue, setForgotTokenValue] = useState('')

  const { goToPrevStep, goToNextStep } = helpers

  const handleForgotPasswordVerify = ({
    identifier,
    phone,
  }: {
    identifier: string
    phone: string
  }) => {
    setCpfValue(identifier)
    setPhoneValue(phone)
    goToNextStep()
  }

  const handleForgotPasswordConfirm = (forgotToken: string) => {
    setForgotTokenValue(forgotToken)
    goToNextStep()
  }

  return (
    <div className="flex h-screen flex-col items-center justify-center">
      <div className="flex w-[38rem] flex-col items-center justify-center gap-6 rounded-lg border border-text-light/20 bg-shape p-6">
        <div className="flex w-full items-center justify-between border-b border-text-light/20 pb-2">
          <div className="flex items-center space-x-3">
            {currentStep > 1 && (
              <FiChevronLeft
                onClick={goToPrevStep}
                className="size-8 cursor-pointer text-primary"
                aria-label="Voltar para formulário"
              />
            )}

            <span className="text-2xl font-normal">Esqueci Minha Senha</span>
          </div>

          <GoBackButton aria-label="Voltar" asChild>
            <IconButtonComponent mode="transparent" size="lg">
              <Close />
            </IconButtonComponent>
          </GoBackButton>
        </div>

        <span className="self-start">
          {currentStep === 1
            ? 'Informe seu documento'
            : currentStep === 2
              ? 'Confirme o código recebido no seu SMS'
              : 'Crie sua Nova Senha'}
        </span>

        {(() => {
          if (currentStep === 1)
            return <ForgotPasswordVerifyForm onConfirm={handleForgotPasswordVerify} />

          if (currentStep === 2)
            return (
              <ForgotPasswordConfirmForm
                identifier={cpfValue}
                phone={phoneValue}
                onConfirm={handleForgotPasswordConfirm}
              />
            )

          if (currentStep === 3) return <ForgotPasswordForm forgotToken={forgotTokenValue} />

          return null
        })()}
      </div>
    </div>
  )
}

type ForgotPasswordVerifyFormProps = {
  onConfirm: (data: { identifier: string; phone: string }) => void
}

type ForgotPasswordVerifyFormData = {
  identifier: string
}

function ForgotPasswordVerifyForm({ onConfirm }: ForgotPasswordVerifyFormProps) {
  const resolver = useValidationResolver(forgotPasswordValidation)

  const {
    control,
    formState: { errors },
    handleSubmit,
  } = useForm<ForgotPasswordVerifyFormData>({ resolver })

  const { forgotPasswordVerifyMutation, isLoading } = useForgotPasswordVerify()

  const handleConfirmForgotPasswordVerify = async ({
    identifier,
  }: ForgotPasswordVerifyFormData) => {
    const result = await forgotPasswordVerifyMutation({ identifier })
    if (result.isLeft()) return

    onConfirm({ identifier, phone: result.value.phone })
  }

  return (
    <form onSubmit={handleSubmit(handleConfirmForgotPasswordVerify)} className="w-full">
      <Controller
        name="identifier"
        control={control}
        render={({ field }) => (
          <TextField error={errors.identifier?.message}>
            <TextField.Label htmlFor="identifier-field">CPF ou CRP</TextField.Label>

            <TextField.Container>
              <Person />

              <TextField.Input asChild>
                <InputComponent
                  {...field}
                  placeholder="Informe seu CPF (paciente) ou CRP (psicólogo)"
                  id="identifier-field"
                  data-cy="identifier-field"
                  data-test-id="identifier-field"
                  type="text"
                  maxLength={14}
                />
              </TextField.Input>
            </TextField.Container>

            <TextField.Error />
          </TextField>
        )}
      />

      <div className="mt-6 flex space-x-6 pt-4">
        <GoBackButton aria-label="Cancelar" asChild>
          <ButtonComponent mode="outlined" color="dark-gray" fullWidth>
            Cancelar
          </ButtonComponent>
        </GoBackButton>

        <ButtonComponent isLoading={isLoading} fullWidth>
          Enviar SMS
        </ButtonComponent>
      </div>
    </form>
  )
}

type ForgotPasswordConfirmFormProps = {
  onConfirm: (forgotToken: string) => void
  identifier: string
  phone: string
}

type ForgotPasswordConfirmFormData = {
  confirmationCode: string
}

function ForgotPasswordConfirmForm({
  onConfirm,
  identifier,
  phone,
}: ForgotPasswordConfirmFormProps) {
  const navigate = useNavigate()

  const { forgotPasswordVerifyMutation: resendConfirmationCodeMutation } = useForgotPasswordVerify()

  const handleResend = async () => {
    const result = await resendConfirmationCodeMutation({ identifier })
    if (result.isLeft()) return
  }

  const { forgotPasswordConfirmMutation, isLoading } = useForgotPasswordConfirm()

  const handleConfirmForgotPasswordConfirm = async ({
    confirmationCode,
  }: ForgotPasswordConfirmFormData) => {
    const result = await forgotPasswordConfirmMutation({ confirmationCode, identifier })
    if (result.isLeft()) return

    onConfirm(result.value)
  }

  return (
    <CodeConfirmationForm
      displayValue={phone}
      onResend={handleResend}
      onConfirm={handleConfirmForgotPasswordConfirm}
      isLoading={isLoading}
      onCancel={() => navigate(-1)}
    />
  )
}

export type ForgotPasswordFormData = {
  password: string
  passwordConfirmation: string
}

export type ForgotPasswordFormProps = {
  forgotToken: string
}

const ForgotPasswordValidation = ValidationComposite.build(
  ...ValidationBuilder.field('password')
    .required()
    .min(8)
    .containsNumber()
    .equalString('passwordConfirmation', 'As senhas não conferem')
    .build(),

  ...ValidationBuilder.field('password')
    .required()
    .min(8)
    .containsNumber()
    .equalString('password', 'As senhas não conferem')
    .build()
)

function ForgotPasswordForm({ forgotToken }: ForgotPasswordFormProps) {
  const { forgotPasswordMutation, isLoading } = useForgotPassword()

  const { signIn: confirmAuth, account } = useAuth()
  const navigate = useNavigate()

  const resolver = useValidationResolver(ForgotPasswordValidation)

  const { type: passwordType, toggleHidePassword } = useToggleHidePassword()
  const { type: passwordConfirmationType, toggleHidePassword: toggleHideConfirmationPassword } =
    useToggleHidePassword()

  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<ForgotPasswordFormData>({ resolver })

  const handleConfirmForgotPasswordConfirm = async ({ password }: ForgotPasswordFormData) => {
    const result = await forgotPasswordMutation({ forgotToken, newPassword: password })
    if (result.isLeft()) return
    // use account as returned by backend (don't force type)
    await confirmAuth(result.value as AccountModel)
    const acc = result.value as AccountModel
    const target = acc.type === 'psychologist' ? '/psicologos/minhas-consultas' : '/psicologos'
    navigate(target, { replace: true })
  }

  const isUserLogged = account?.type === 'user' ? !!account?.user?.id : !!account?.psychologist?.id
  if (isUserLogged) return null

  return (
    <form onSubmit={handleSubmit(handleConfirmForgotPasswordConfirm)} className="w-full">
      <TextField error={errors.password?.message}>
        <TextField.Label htmlFor="password-field">Senha</TextField.Label>

        <TextField.Container>
          <Lock />

          <TextField.Input
            {...register('password')}
            placeholder="Insira sua senha"
            type={passwordType}
          />

          {passwordType === 'text' ? (
            <Eye onClick={toggleHidePassword} aria-label="Esconder senha" />
          ) : (
            <EyeOff onClick={toggleHidePassword} aria-label="Mostrar senha" />
          )}
        </TextField.Container>

        <TextField.Error />
      </TextField>

      <TextField className="mt-4" error={errors.passwordConfirmation?.message}>
        <TextField.Label htmlFor="password-confirmation-field">Confirmar Senha</TextField.Label>

        <TextField.Container>
          <Lock />

          <TextField.Input
            {...register('passwordConfirmation')}
            placeholder="Insira sua senha novamente"
            type={passwordConfirmationType}
          />

          {passwordConfirmationType === 'text' ? (
            <Eye onClick={toggleHideConfirmationPassword} aria-label="Esconder confirmação senha" />
          ) : (
            <EyeOff
              onClick={toggleHideConfirmationPassword}
              aria-label="Mostrar confirmação senha"
            />
          )}
        </TextField.Container>

        <TextField.Error />
      </TextField>

      <div className="mt-6 flex space-x-6 pt-4">
        <GoBackButton aria-label="Cancelar" asChild>
          <ButtonComponent mode="outlined" color="dark-gray" fullWidth>
            Cancelar
          </ButtonComponent>
        </GoBackButton>

        <ButtonComponent isLoading={isLoading} fullWidth>
          Criar nova senha
        </ButtonComponent>
      </div>
    </form>
  )
}
