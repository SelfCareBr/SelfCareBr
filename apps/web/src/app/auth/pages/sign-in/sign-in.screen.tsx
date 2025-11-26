import { useState } from 'react'

import { ReactComponent as SelfCareLogo } from '@assets/images/logo.svg'
import { ValidationBuilder } from '@frontend/common/helpers/validation-builder'
import { ValidationComposite } from '@frontend/common/helpers/validation-composite'
import { useDisclosure, useValidationResolver } from '@frontend/common/presentation/hooks'
import { cpfMask } from '@frontend/common/utils'
import {
  ButtonComponent,
  Eye,
  EyeOff,
  InputComponent,
  Lock,
  Person,
  TextField,
} from '@frontend/web/ui'
import { useForm, Controller } from 'react-hook-form'
import { Link, Navigate } from 'react-router-dom'

import { ConfirmUserAuthenticateDialog } from '@/modules/auth/components/confirm-user-authenticate-dialog/confirm-user-authenticate-dialog'
import { useUserSignIn } from '@/modules/auth/hooks/use-user-sign-in'
import { useAuth } from '@/modules/auth/presentation/contexts/authentication-context'
import { useToggleHidePassword } from '@/modules/auth/presentation/hooks/use-toggle-hide-password'

const authValidation = ValidationComposite.build(
  ...ValidationBuilder.field('cpf').required().cpf().build(),
  ...ValidationBuilder.field('password').required().build()
)

type FormData = {
  cpf: string
  password: string
}

export function SignInScreen() {
  const {
    open: openConfirmTwoFactorSignIn,
    isOpen: isOpenConfirmTwoFactorSignIn,
    close: closeConfirmTwoFactorSignIn,
  } = useDisclosure()

  const [phone, setPhone] = useState<string>('')
  const [cpf, setCpf] = useState<string>('')
  const [password, setPassword] = useState<string>('')

  const resolver = useValidationResolver(authValidation)

  const { signInMutation, isLoading } = useUserSignIn()

  const { type, toggleHidePassword } = useToggleHidePassword()

  const { signIn: confirmSignIn, account } = useAuth()

  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitted },
  } = useForm<FormData>({ resolver })

  const handleLoginSubmit = async (data: FormData) => {
    const result = await signInMutation(data)
    if (result.isLeft()) return

    setPhone(result.value.phone)
    setCpf(data.cpf)
    setPassword(data.password)
    openConfirmTwoFactorSignIn()
  }

  if (account?.user.id) return <Navigate to={'/administracao'} />

  return (
    <div className="flex h-screen flex-col items-center justify-center">
      <SelfCareLogo aria-label="Logo Self Care" id="logo" />

      <form onSubmit={handleSubmit(handleLoginSubmit)} className="mt-6 w-full max-w-96 px-6">
        <Controller
          name="cpf"
          control={control}
          render={({ field }) => (
            <TextField error={errors.cpf?.message}>
              <TextField.Label htmlFor="cpf-field">CPF</TextField.Label>

              <TextField.Container>
                <Person />

                <TextField.Input asChild>
                  <InputComponent
                    {...field}
                    mask={cpfMask}
                    placeholder="CPF"
                    id="cpf-field"
                    data-cy="cpf-field"
                    data-test-id="cpf-field"
                    type="numeric"
                    maxLength={14}
                  />
                </TextField.Input>
              </TextField.Container>

              <TextField.Error />
            </TextField>
          )}
        />

        <TextField className="mt-4" error={errors.password?.message}>
          <TextField.Label htmlFor="password-field">Senha</TextField.Label>

          <TextField.Container>
            <Lock />

            <TextField.Input
              {...register('password')}
              placeholder="Senha"
              id="password-field"
              data-cy="password-field"
              data-test-id="password-field"
              type={type}
            />

            {type === 'text' ? (
              <Eye
                onClick={toggleHidePassword}
                aria-label="Esconder senha"
                className="hover:text-light-gray/40"
              />
            ) : (
              <EyeOff
                onClick={toggleHidePassword}
                aria-label="Mostrar senha"
                className="hover:text-light-gray/40"
              />
            )}
          </TextField.Container>

          <TextField.Error />
        </TextField>

        <div className="mt-4 text-right font-medium text-primary">
          <Link to="/recuperar-senha" className="text-sm hover:underline ">
            Esqueci Minha Senha
          </Link>
        </div>

        <ButtonComponent
          isLoading={isLoading}
          isDisabled={isSubmitted && !isValid}
          className="mt-6"
          fullWidth
          data-cy="sign-in-submit-button"
        >
          Entrar
        </ButtonComponent>
      </form>

      <ConfirmUserAuthenticateDialog
        isOpen={isOpenConfirmTwoFactorSignIn}
        onClose={closeConfirmTwoFactorSignIn}
        onConfirm={confirmSignIn}
        password={password}
        phone={phone}
        cpf={cpf}
      />
    </div>
  )
}
