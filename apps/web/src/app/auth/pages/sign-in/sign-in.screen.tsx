import { useEffect, useState } from 'react'

import SelfCareLogo from '@assets/images/logo.png'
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
  Tabs,
  TextField,
} from '@frontend/web/ui'
import { Controller, useForm } from 'react-hook-form'
import { Link, Navigate, useSearchParams } from 'react-router-dom'

import { ConfirmPsychologistAuthenticateDialog } from '@/modules/auth/components/confirm-psychologist-authenticate-dialog/confirm-psychologist-authenticate-dialog'
import { ConfirmUserAuthenticateDialog } from '@/modules/auth/components/confirm-user-authenticate-dialog/confirm-user-authenticate-dialog'
import { usePsychologistSignIn } from '@/modules/auth/hooks/use-psychologist-sign-in'
import { useUserSignIn } from '@/modules/auth/hooks/use-user-sign-in'
import type { AccountModel } from '@/modules/auth/models/account.model'
import { useAuth } from '@/modules/auth/presentation/contexts/authentication-context'
import { useToggleHidePassword } from '@/modules/auth/presentation/hooks/use-toggle-hide-password'
import { ConfirmPsychologistSignInUseCaseOutputSuccess } from '@/modules/auth/use-cases/confirm-psychologist-signin/confirm-psychologist-signin-use-case.interface'
import { ConfirmSignInUseCaseOutputSuccess } from '@/modules/auth/use-cases/confirm-signin/confirm-signin-use-case.interface'

const patientAuthValidation = ValidationComposite.build(
  ...ValidationBuilder.field('cpf').required().cpf().build(),
  ...ValidationBuilder.field('password').required().build()
)

const psychologistAuthValidation = ValidationComposite.build(
  ...ValidationBuilder.field('crp').required().build(),
  ...ValidationBuilder.field('password').required().build()
)

type AuthType = 'user' | 'psychologist'

type PatientFormData = {
  cpf: string
  password: string
}

type PsychologistFormData = {
  crp: string
  password: string
}

export function SignInScreen() {
  const [searchParams] = useSearchParams()
  const [authType, setAuthType] = useState<AuthType>(
    searchParams.get('tipo') === 'psicologo' ? 'psychologist' : 'user'
  )

  useEffect(() => {
    const tipo = searchParams.get('tipo')
    if (tipo === 'psicologo') setAuthType('psychologist')
    if (tipo === 'paciente') setAuthType('user')
  }, [searchParams])

  const {
    open: openConfirmUserTwoFactorSignIn,
    isOpen: isOpenConfirmUserTwoFactorSignIn,
    close: closeConfirmUserTwoFactorSignIn,
  } = useDisclosure()

  const {
    open: openConfirmPsychologistTwoFactorSignIn,
    isOpen: isOpenConfirmPsychologistTwoFactorSignIn,
    close: closeConfirmPsychologistTwoFactorSignIn,
  } = useDisclosure()

  const [patientPhone, setPatientPhone] = useState<string>('')
  const [cpf, setCpf] = useState<string>('')
  const [patientPassword, setPatientPassword] = useState<string>('')

  const [psychologistPhone, setPsychologistPhone] = useState<string>('')
  const [crp, setCrp] = useState<string>('')
  const [psychologistPassword, setPsychologistPassword] = useState<string>('')

  const patientResolver = useValidationResolver(patientAuthValidation)
  const psychologistResolver = useValidationResolver(psychologistAuthValidation)

  const { signInMutation, isLoading } = useUserSignIn()
  const { signInMutation: psychologistSignInMutation, isLoading: isLoadingPsychologist } =
    usePsychologistSignIn()

  const { type, toggleHidePassword } = useToggleHidePassword()
  const { type: psychologistPasswordType, toggleHidePassword: togglePsychologistPassword } =
    useToggleHidePassword()

  const { signIn: confirmSignIn, account } = useAuth()

  const {
    control,
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitted },
  } = useForm<PatientFormData>({ resolver: patientResolver })

  const {
    control: psychologistControl,
    register: registerPsychologist,
    handleSubmit: handlePsychologistSubmit,
    formState: {
      errors: psychologistErrors,
      isSubmitted: isPsychologistSubmitted,
      isValid: isPsychologistValid,
    },
  } = useForm<PsychologistFormData>({ resolver: psychologistResolver })

  const handlePatientLoginSubmit = async (data: PatientFormData) => {
    const result = await signInMutation(data)
    if (result.isLeft()) return

    setPatientPhone(result.value.phone)
    setCpf(data.cpf)
    setPatientPassword(data.password)
    openConfirmUserTwoFactorSignIn()
  }

  const handlePsychologistLoginSubmit = async (data: PsychologistFormData) => {
    const result = await psychologistSignInMutation(data)
    if (result.isLeft()) return

    setPsychologistPhone(result.value.phone)
    setCrp(data.crp)
    setPsychologistPassword(data.password)
    openConfirmPsychologistTwoFactorSignIn()
  }

  const handleConfirmPatient = async (accountData: ConfirmSignInUseCaseOutputSuccess) => {
    await confirmSignIn({ ...accountData, type: 'user' } as AccountModel)
  }

  const handleConfirmPsychologist = async (
    accountData: ConfirmPsychologistSignInUseCaseOutputSuccess
  ) => {
    await confirmSignIn({ ...accountData, type: 'psychologist' } as AccountModel)
  }

  const isUserLogged = account?.type === 'user' ? !!account.user?.id : !!account?.psychologist?.id
  if (isUserLogged) {
    const redirectPath =
      account?.type === 'psychologist' ? '/psicologos/minhas-consultas' : '/psicologos'
    return <Navigate to={redirectPath} />
  }

  return (
    <div className="flex min-h-screen w-full justify-center overflow-y-auto bg-background px-4 py-8">
      <div className="flex w-full max-w-5xl flex-col items-center">
        <img
          src={SelfCareLogo}
          alt="Logo Self Care"
          id="logo"
          className="h-32 w-auto"
          loading="lazy"
        />

        <div className="mt-6 w-full max-w-3xl rounded-xl border border-text-light/20 bg-shape p-8 shadow-xl">
          <Tabs
            selectedIndex={authType === 'user' ? 0 : 1}
            onChange={(index) => setAuthType(index === 0 ? 'user' : 'psychologist')}
          >
            <Tabs.List mode="rounded" className="justify-center">
              <Tabs.Tab>Paciente</Tabs.Tab>

              <Tabs.Tab>Psicólogo</Tabs.Tab>
            </Tabs.List>

            <Tabs.Panels className="mt-8">
              <Tabs.Panel>
                <form
                  onSubmit={handleSubmit(handlePatientLoginSubmit)}
                  className="mx-auto space-y-6"
                >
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

                  <TextField error={errors.password?.message}>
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

                  <div className="flex justify-end text-sm font-medium text-primary">
                    <Link
                      to="/recuperar-senha"
                      className="transition-colors duration-150 hover:underline"
                    >
                      Esqueci Minha Senha
                    </Link>
                  </div>

                  <div className="space-y-3">
                    <ButtonComponent
                      isLoading={isLoading}
                      isDisabled={isSubmitted && !isValid}
                      className="w-full"
                      fullWidth
                      data-cy="sign-in-submit-button"
                    >
                      Entrar como paciente
                    </ButtonComponent>

                    <ButtonComponent
                      mode="outlined"
                      color="primary"
                      className="w-full"
                      fullWidth
                      asChild
                    >
                      <Link to="/cadastro?tipo=paciente">Criar conta</Link>
                    </ButtonComponent>
                  </div>
                </form>
              </Tabs.Panel>

              <Tabs.Panel>
                <form
                  onSubmit={handlePsychologistSubmit(handlePsychologistLoginSubmit)}
                  className="mx-auto max-w-xl space-y-6"
                >
                  <Controller
                    name="crp"
                    control={psychologistControl}
                    render={({ field }) => (
                      <TextField error={psychologistErrors.crp?.message}>
                        <TextField.Label htmlFor="crp-field">CRP</TextField.Label>

                        <TextField.Container>
                          <Person />

                          <TextField.Input
                            {...field}
                            placeholder="CRP"
                            id="crp-field"
                            data-cy="crp-field"
                            data-test-id="crp-field"
                            maxLength={20}
                          />
                        </TextField.Container>

                        <TextField.Error />
                      </TextField>
                    )}
                  />

                  <TextField error={psychologistErrors.password?.message}>
                    <TextField.Label htmlFor="psychologist-password-field">Senha</TextField.Label>

                    <TextField.Container>
                      <Lock />

                      <TextField.Input
                        {...registerPsychologist('password')}
                        placeholder="Senha"
                        id="psychologist-password-field"
                        data-cy="psychologist-password-field"
                        data-test-id="psychologist-password-field"
                        type={psychologistPasswordType}
                      />

                      {psychologistPasswordType === 'text' ? (
                        <Eye
                          onClick={togglePsychologistPassword}
                          aria-label="Esconder senha"
                          className="hover:text-light-gray/40"
                        />
                      ) : (
                        <EyeOff
                          onClick={togglePsychologistPassword}
                          aria-label="Mostrar senha"
                          className="hover:text-light-gray/40"
                        />
                      )}
                    </TextField.Container>

                    <TextField.Error />
                  </TextField>

                  <div className="flex justify-end text-sm font-medium text-primary">
                    <Link
                      to="/recuperar-senha"
                      className="transition-colors duration-150 hover:underline"
                    >
                      Esqueci Minha Senha
                    </Link>
                  </div>

                  <div className="space-y-3">
                    <ButtonComponent
                      isLoading={isLoadingPsychologist}
                      isDisabled={isPsychologistSubmitted && !isPsychologistValid}
                      className="w-full"
                      fullWidth
                    >
                      Entrar como psicólogo
                    </ButtonComponent>

                    <ButtonComponent
                      mode="outlined"
                      color="primary"
                      className="w-full"
                      fullWidth
                      asChild
                    >
                      <Link to="/cadastro?tipo=psicologo">Criar conta</Link>
                    </ButtonComponent>
                  </div>
                </form>
              </Tabs.Panel>
            </Tabs.Panels>
          </Tabs>
        </div>
      </div>

      <ConfirmUserAuthenticateDialog
        isOpen={isOpenConfirmUserTwoFactorSignIn}
        onClose={closeConfirmUserTwoFactorSignIn}
        onConfirm={handleConfirmPatient}
        password={patientPassword}
        phone={patientPhone}
        cpf={cpf}
      />

      <ConfirmPsychologistAuthenticateDialog
        isOpen={isOpenConfirmPsychologistTwoFactorSignIn}
        onClose={closeConfirmPsychologistTwoFactorSignIn}
        onConfirm={handleConfirmPsychologist}
        password={psychologistPassword}
        phone={psychologistPhone}
        crp={crp}
      />
    </div>
  )
}
