import { useEffect, useState } from 'react'

import SelfCareLogo from '@assets/images/logo.png'
import { ValidationBuilder } from '@frontend/common/helpers/validation-builder'
import { ValidationComposite } from '@frontend/common/helpers/validation-composite'
import { useValidationResolver } from '@frontend/common/presentation/hooks'
import { cpfMask, currencyMask, phoneMask } from '@frontend/common/utils'
import {
  ButtonComponent,
  Chip,
  Eye,
  EyeOff,
  InputComponent,
  Lock,
  Person,
  Tabs,
  TextField,
} from '@frontend/web/ui'
import { Controller, useForm } from 'react-hook-form'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'

import { useSignUpPsychologist } from '@/modules/auth/hooks/use-signup-psychologist'
import { useSignUpUser } from '@/modules/auth/hooks/use-signup-user'
import { useToggleHidePassword } from '@/modules/auth/presentation/hooks/use-toggle-hide-password'
import { toast } from '@/modules/shared/core/utils/toast.util'

type AccountType = 'user' | 'psychologist'

type PatientSignUpFormData = {
  name: string
  cpf: string
  phone: string
  email?: string
  password: string
  passwordConfirmation: string
}

type PsychologistSignUpFormData = {
  name: string
  crp: string
  phone: string
  email?: string
  bio?: string
  specialties: string[]
  specialtyInput: string
  pricePerSession: number
  password: string
  passwordConfirmation: string
}

const patientSignUpValidation = ValidationComposite.build(
  ...ValidationBuilder.field('name').required().name().build(),
  ...ValidationBuilder.field('cpf').required().cpf().build(),
  ...ValidationBuilder.field('phone').required().phone().build(),
  ...ValidationBuilder.field('password')
    .required()
    .min(8)
    .containsNumber()
    .equalString('passwordConfirmation', 'As senhas não conferem')
    .build(),
  ...ValidationBuilder.field('passwordConfirmation')
    .required()
    .min(8)
    .containsNumber()
    .equalString('password', 'As senhas não conferem')
    .build()
)

const psychologistSignUpValidation = ValidationComposite.build(
  ...ValidationBuilder.field('name').required().name().build(),
  ...ValidationBuilder.field('crp').required().build(),
  ...ValidationBuilder.field('phone').required().phone().build(),
  ...ValidationBuilder.field('pricePerSession').required().build(),
  ...ValidationBuilder.field('password')
    .required()
    .min(8)
    .containsNumber()
    .equalString('passwordConfirmation', 'As senhas não conferem')
    .build(),
  ...ValidationBuilder.field('passwordConfirmation')
    .required()
    .min(8)
    .containsNumber()
    .equalString('password', 'As senhas não conferem')
    .build()
)

export function SignUpScreen() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const currency = currencyMask()

  const [accountType, setAccountType] = useState<AccountType>(
    searchParams.get('tipo') === 'psicologo' ? 'psychologist' : 'user'
  )

  useEffect(() => {
    const tipo = searchParams.get('tipo')
    if (tipo === 'psicologo') setAccountType('psychologist')
    if (tipo === 'paciente') setAccountType('user')
  }, [searchParams])

  const patientResolver = useValidationResolver(patientSignUpValidation)
  const psychologistResolver = useValidationResolver(psychologistSignUpValidation)

  const { signUpMutation, isLoading: isPatientLoading } = useSignUpUser()
  const { signUpMutation: signUpPsychologistMutation, isLoading: isPsychologistLoading } =
    useSignUpPsychologist()

  const { type: patientPasswordType, toggleHidePassword: togglePatientPassword } =
    useToggleHidePassword()
  const {
    type: patientPasswordConfirmationType,
    toggleHidePassword: togglePatientPasswordConfirmation,
  } = useToggleHidePassword()

  const { type: psychologistPasswordType, toggleHidePassword: togglePsychologistPassword } =
    useToggleHidePassword()
  const {
    type: psychologistPasswordConfirmationType,
    toggleHidePassword: togglePsychologistPasswordConfirmation,
  } = useToggleHidePassword()

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid, isSubmitted },
  } = useForm<PatientSignUpFormData>({ resolver: patientResolver })

  const {
    control: psychologistControl,
    register: registerPsychologist,
    handleSubmit: handlePsychologistSubmit,
    reset: resetPsychologist,
    watch: watchPsychologist,
    setValue: setPsychologistValue,
    formState: {
      errors: psychologistErrors,
      isValid: isPsychologistValid,
      isSubmitted: isPsychologistSubmitted,
    },
  } = useForm<PsychologistSignUpFormData>({
    resolver: psychologistResolver,
    defaultValues: {
      specialties: [],
      specialtyInput: '',
      pricePerSession: 0,
    },
  })

  const psychologistSpecialties = watchPsychologist('specialties')
  const specialtyDraft = watchPsychologist('specialtyInput')

  const handlePatientSignUp = async (data: PatientSignUpFormData) => {
    const result = await signUpMutation({
      name: data.name,
      cpf: data.cpf,
      phone: data.phone,
      email: data.email || null,
      password: data.password,
    })
    if (result.isLeft()) return

    toast.success('Cadastro criado com sucesso! Faça login para continuar.')
    reset()
    navigate('/?tipo=paciente')
  }

  const handlePsychologistSignUp = async (data: PsychologistSignUpFormData) => {
    if (!data.pricePerSession || Number.isNaN(data.pricePerSession)) {
      toast.error('Informe um valor por sessão válido')
      return
    }

    const result = await signUpPsychologistMutation({
      name: data.name,
      crp: data.crp,
      phone: data.phone,
      email: data.email || null,
      bio: data.bio || null,
      specialties: data.specialties,
      pricePerSession: data.pricePerSession,
      password: data.password,
    })
    if (result.isLeft()) return

    toast.success('Cadastro criado com sucesso! Faça login para continuar.')
    resetPsychologist()
    navigate('/?tipo=psicologo')
  }

  useEffect(() => {
    registerPsychologist('specialties')
  }, [registerPsychologist])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background">
      <img
        src={SelfCareLogo}
        alt="Logo Self Care"
        id="logo"
        className="h-32 w-auto"
        loading="lazy"
      />

      <div className="my-8 rounded-lg border border-text-light/20 bg-shape p-8 shadow-xl md:p-10">
        <Tabs
          selectedIndex={accountType === 'user' ? 0 : 1}
          onChange={(index) => setAccountType(index === 0 ? 'user' : 'psychologist')}
        >
          <Tabs.List mode="rounded" className="justify-center">
            <Tabs.Tab>Paciente</Tabs.Tab>

            <Tabs.Tab>Psicólogo</Tabs.Tab>
          </Tabs.List>

          <Tabs.Panels className="mt-8">
            <Tabs.Panel>
              <form onSubmit={handleSubmit(handlePatientSignUp)} className="mx-auto space-y-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <TextField error={errors.name?.message}>
                    <TextField.Label htmlFor="patient-name-field">Nome Completo</TextField.Label>

                    <TextField.Container>
                      <Person />

                      <TextField.Input
                        {...register('name')}
                        id="patient-name-field"
                        placeholder="Digite seu nome"
                      />
                    </TextField.Container>

                    <TextField.Error />
                  </TextField>

                  <Controller
                    name="cpf"
                    control={control}
                    render={({ field }) => (
                      <TextField error={errors.cpf?.message}>
                        <TextField.Label htmlFor="patient-cpf-field">CPF</TextField.Label>

                        <TextField.Container>
                          <Person />

                          <TextField.Input asChild>
                            <InputComponent
                              {...field}
                              mask={cpfMask}
                              placeholder="CPF"
                              id="patient-cpf-field"
                              type="numeric"
                              maxLength={14}
                            />
                          </TextField.Input>
                        </TextField.Container>

                        <TextField.Error />
                      </TextField>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <Controller
                    name="phone"
                    control={control}
                    render={({ field }) => (
                      <TextField error={errors.phone?.message}>
                        <TextField.Label htmlFor="patient-phone-field">Telefone</TextField.Label>

                        <TextField.Container>
                          <TextField.Input asChild>
                            <InputComponent
                              {...field}
                              mask={phoneMask}
                              placeholder="(00) 00000-0000"
                              id="patient-phone-field"
                              type="tel"
                              maxLength={15}
                            />
                          </TextField.Input>
                        </TextField.Container>

                        <TextField.Error />
                      </TextField>
                    )}
                  />

                  <TextField error={errors.email?.message}>
                    <TextField.Label htmlFor="patient-email-field">
                      E-mail (opcional)
                    </TextField.Label>

                    <TextField.Container>
                      <TextField.Input
                        {...register('email')}
                        id="patient-email-field"
                        placeholder="email@exemplo.com"
                        type="email"
                      />
                    </TextField.Container>

                    <TextField.Error />
                  </TextField>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <TextField error={errors.password?.message}>
                    <TextField.Label htmlFor="patient-password-field">Senha</TextField.Label>

                    <TextField.Container>
                      <Lock />

                      <TextField.Input
                        {...register('password')}
                        id="patient-password-field"
                        placeholder="Crie uma senha"
                        type={patientPasswordType}
                      />

                      {patientPasswordType === 'text' ? (
                        <Eye
                          onClick={togglePatientPassword}
                          aria-label="Esconder senha"
                          className="hover:text-light-gray/40"
                        />
                      ) : (
                        <EyeOff
                          onClick={togglePatientPassword}
                          aria-label="Mostrar senha"
                          className="hover:text-light-gray/40"
                        />
                      )}
                    </TextField.Container>

                    <TextField.Error />
                  </TextField>

                  <TextField error={errors.passwordConfirmation?.message}>
                    <TextField.Label htmlFor="patient-password-confirmation-field">
                      Confirmar Senha
                    </TextField.Label>

                    <TextField.Container>
                      <Lock />

                      <TextField.Input
                        {...register('passwordConfirmation')}
                        id="patient-password-confirmation-field"
                        placeholder="Repita a senha"
                        type={patientPasswordConfirmationType}
                      />

                      {patientPasswordConfirmationType === 'text' ? (
                        <Eye
                          onClick={togglePatientPasswordConfirmation}
                          aria-label="Esconder confirmação senha"
                          className="hover:text-light-gray/40"
                        />
                      ) : (
                        <EyeOff
                          onClick={togglePatientPasswordConfirmation}
                          aria-label="Mostrar confirmação senha"
                          className="hover:text-light-gray/40"
                        />
                      )}
                    </TextField.Container>

                    <TextField.Error />
                  </TextField>
                </div>

                <ButtonComponent
                  isLoading={isPatientLoading}
                  isDisabled={isSubmitted && !isValid}
                  fullWidth
                >
                  Criar conta como paciente
                </ButtonComponent>
              </form>
            </Tabs.Panel>

            <Tabs.Panel>
              <form
                onSubmit={handlePsychologistSubmit(handlePsychologistSignUp)}
                className="mx-auto max-w-2xl space-y-6"
              >
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <TextField error={psychologistErrors.name?.message}>
                    <TextField.Label htmlFor="psychologist-name-field">
                      Nome Completo
                    </TextField.Label>

                    <TextField.Container>
                      <Person />

                      <TextField.Input
                        {...registerPsychologist('name')}
                        id="psychologist-name-field"
                        placeholder="Digite seu nome"
                      />
                    </TextField.Container>

                    <TextField.Error />
                  </TextField>

                  <Controller
                    name="crp"
                    control={psychologistControl}
                    render={({ field }) => (
                      <TextField error={psychologistErrors.crp?.message}>
                        <TextField.Label htmlFor="psychologist-crp-field">CRP</TextField.Label>

                        <TextField.Container>
                          <Person />

                          <TextField.Input
                            {...field}
                            id="psychologist-crp-field"
                            placeholder="CRP"
                            maxLength={20}
                          />
                        </TextField.Container>

                        <TextField.Error />
                      </TextField>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <Controller
                    name="phone"
                    control={psychologistControl}
                    render={({ field }) => (
                      <TextField error={psychologistErrors.phone?.message}>
                        <TextField.Label htmlFor="psychologist-phone-field">
                          Telefone
                        </TextField.Label>

                        <TextField.Container>
                          <TextField.Input asChild>
                            <InputComponent
                              {...field}
                              mask={phoneMask}
                              placeholder="(00) 00000-0000"
                              id="psychologist-phone-field"
                              type="tel"
                              maxLength={15}
                            />
                          </TextField.Input>
                        </TextField.Container>

                        <TextField.Error />
                      </TextField>
                    )}
                  />

                  <TextField error={psychologistErrors.email?.message}>
                    <TextField.Label htmlFor="psychologist-email-field">
                      E-mail (opcional)
                    </TextField.Label>

                    <TextField.Container>
                      <TextField.Input
                        {...registerPsychologist('email')}
                        id="psychologist-email-field"
                        placeholder="email@exemplo.com"
                        type="email"
                      />
                    </TextField.Container>

                    <TextField.Error />
                  </TextField>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <Controller
                    name="pricePerSession"
                    control={psychologistControl}
                    render={({ field }) => (
                      <TextField error={psychologistErrors.pricePerSession?.message}>
                        <TextField.Label htmlFor="psychologist-price-field">
                          Valor por sessão (R$)
                        </TextField.Label>

                        <TextField.Container>
                          <TextField.Input asChild>
                            <InputComponent
                              {...field}
                              id="psychologist-price-field"
                              mask={currency}
                              inputMode="numeric"
                            />
                          </TextField.Input>
                        </TextField.Container>

                        <TextField.Error />
                      </TextField>
                    )}
                  />

                  <div className="flex flex-col gap-2">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                      <TextField.Label className="sm:w-36" htmlFor="psychologist-specialties-field">
                        Especialidades
                      </TextField.Label>

                      <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                        <Controller
                          name="specialtyInput"
                          control={psychologistControl}
                          render={({ field }) => (
                            <TextField.Container className="flex-1">
                              <TextField.Input asChild>
                                <InputComponent
                                  {...field}
                                  id="psychologist-specialties-field"
                                  placeholder="Digite e inclua as especialidades"
                                />
                              </TextField.Input>
                            </TextField.Container>
                          )}
                        />

                        <ButtonComponent
                          type="button"
                          mode="contained"
                          onClick={handleAddSpecialty}
                        >
                          Incluir
                        </ButtonComponent>
                      </div>
                    </div>

                    {psychologistSpecialties.length === 0 ? (
                      <span className="text-sm text-text-light">
                        Nenhuma especialidade adicionada.
                      </span>
                    ) : (
                      <div className="flex w-full max-w-full flex-wrap items-center gap-2">
                        {psychologistSpecialties.map((specialty) => (
                          <Chip
                            key={specialty}
                            className="bg-primary/10 text-primary"
                            onDelete={() => handleRemoveSpecialty(specialty)}
                          >
                            {specialty}
                          </Chip>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <TextField error={psychologistErrors.bio?.message}>
                  <TextField.Label htmlFor="psychologist-bio-field">Bio (opcional)</TextField.Label>

                  <TextField.Container className="items-start">
                    <textarea
                      {...registerPsychologist('bio')}
                      id="psychologist-bio-field"
                      placeholder="Fale um pouco sobre você e sua abordagem"
                      className="h-24 w-full resize-none rounded-md border-none bg-transparent text-base text-text-light outline-none"
                    />
                  </TextField.Container>

                  <TextField.Error />
                </TextField>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <TextField error={psychologistErrors.password?.message}>
                    <TextField.Label htmlFor="psychologist-password-field">Senha</TextField.Label>

                    <TextField.Container>
                      <Lock />

                      <TextField.Input
                        {...registerPsychologist('password')}
                        id="psychologist-password-field"
                        placeholder="Crie uma senha"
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

                  <TextField error={psychologistErrors.passwordConfirmation?.message}>
                    <TextField.Label htmlFor="psychologist-password-confirmation-field">
                      Confirmar Senha
                    </TextField.Label>

                    <TextField.Container>
                      <Lock />

                      <TextField.Input
                        {...registerPsychologist('passwordConfirmation')}
                        id="psychologist-password-confirmation-field"
                        placeholder="Repita a senha"
                        type={psychologistPasswordConfirmationType}
                      />

                      {psychologistPasswordConfirmationType === 'text' ? (
                        <Eye
                          onClick={togglePsychologistPasswordConfirmation}
                          aria-label="Esconder confirmação senha"
                          className="hover:text-light-gray/40"
                        />
                      ) : (
                        <EyeOff
                          onClick={togglePsychologistPasswordConfirmation}
                          aria-label="Mostrar confirmação senha"
                          className="hover:text-light-gray/40"
                        />
                      )}
                    </TextField.Container>

                    <TextField.Error />
                  </TextField>
                </div>

                <ButtonComponent
                  isLoading={isPsychologistLoading}
                  isDisabled={isPsychologistSubmitted && !isPsychologistValid}
                  fullWidth
                >
                  Criar conta como psicólogo
                </ButtonComponent>
              </form>
            </Tabs.Panel>
          </Tabs.Panels>
        </Tabs>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm font-medium text-primary">
          <Link
            to={`/?tipo=${accountType === 'psychologist' ? 'psicologo' : 'paciente'}`}
            className="transition-colors duration-150 hover:underline"
          >
            Já possui conta? Entrar
          </Link>
        </div>
      </div>
    </div>
  )
}
const handleAddSpecialty = () => {
  const value = specialtyDraft?.trim()
  if (!value) return

  if (psychologistSpecialties.includes(value)) {
    setPsychologistValue('specialtyInput', '')
    return
  }

  setPsychologistValue('specialties', [...psychologistSpecialties, value])
  setPsychologistValue('specialtyInput', '')
}

const handleRemoveSpecialty = (value: string) => {
  setPsychologistValue(
    'specialties',
    psychologistSpecialties.filter((item) => item !== value)
  )
}
