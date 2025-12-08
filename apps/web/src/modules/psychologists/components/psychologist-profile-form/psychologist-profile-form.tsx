import { ValidationBuilder } from '@frontend/common/helpers/validation-builder'
import { ValidationComposite } from '@frontend/common/helpers/validation-composite'
import { useValidationResolver } from '@frontend/common/presentation/hooks'
import { currencyMask, isEmailValid, phoneMask } from '@frontend/common/utils'
import { ButtonComponent, Chip, InputComponent, SlideOver, SlideOverField } from '@frontend/web/ui'
import { useEffect, useMemo } from 'react'
import { Controller, useForm } from 'react-hook-form'

const psychologistProfileFormValidation = ValidationComposite.build(
  ...ValidationBuilder.field('name').required().name().build(),
  ...ValidationBuilder.field('crp').required().build(),
  ...ValidationBuilder.field('phone').required().phone().build(),
  ...ValidationBuilder.field('pricePerSession').required().build()
)

type PsychologistProfileFormData = {
  name: string
  crp: string
  phone: string
  email: string
  bio: string
  specialties: string[]
  specialtyInput: string
  pricePerSession: number
}

export type PsychologistProfileFormOutput = {
  name: string
  crp: string
  phone: string
  email: string | null
  bio: string | null
  specialties: string[]
  pricePerSession: number
}

type PsychologistProfileFormProps = {
  values?: Partial<Omit<PsychologistProfileFormData, 'pricePerSession'>> & {
    pricePerSession?: number
  }
  isLoading: boolean
  submitTitle: string
  onClose: () => void
  onSubmit: (data: PsychologistProfileFormOutput) => void
}

export function PsychologistProfileForm({
  isLoading,
  onClose,
  onSubmit,
  submitTitle,
  values = {} as Partial<PsychologistProfileFormData>,
}: PsychologistProfileFormProps) {
  const resolver = useValidationResolver(psychologistProfileFormValidation)
  const currency = useMemo(() => currencyMask(), [])

  const {
    control,
    register,
    handleSubmit,
    setError,
    watch,
    setValue,
    formState: { errors, isSubmitted, isValid },
  } = useForm<PsychologistProfileFormData>({
    resolver,
    defaultValues: {
      name: values.name ?? '',
      crp: values.crp ?? '',
      phone: values.phone ?? '',
      email: values.email ?? '',
      bio: values.bio ?? '',
      specialties: values.specialties ?? [],
      specialtyInput: '',
      pricePerSession: values.pricePerSession ?? 0,
    },
  })

  const specialties = watch('specialties')
  const specialtyInput = watch('specialtyInput')

  useEffect(() => {
    register('specialties')
  }, [register])

  const handleFormSubmit = (data: PsychologistProfileFormData) => {
    const parsedEmail = data.email?.trim() ?? ''
    if (parsedEmail && !isEmailValid(parsedEmail)) {
      setError('email', { type: 'validate', message: 'E-mail inválido' })
      return
    }

    if (!data.pricePerSession || data.pricePerSession <= 0) {
      setError('pricePerSession', { type: 'validate', message: 'Informe um valor válido' })
      return
    }

    onSubmit({
      name: data.name,
      crp: data.crp,
      phone: data.phone,
      email: parsedEmail ? parsedEmail : null,
      bio: data.bio?.trim() ? data.bio.trim() : null,
      pricePerSession: data.pricePerSession,
      specialties: data.specialties,
    })
  }

  const handleAddSpecialty = () => {
    const value = specialtyInput?.trim()
    if (!value) return

    const exists = specialties.includes(value)
    if (exists) {
      setValue('specialtyInput', '')
      return
    }

    setValue('specialties', [...specialties, value])
    setValue('specialtyInput', '')
  }

  const handleRemoveSpecialty = (value: string) => {
    setValue(
      'specialties',
      specialties.filter((item) => item !== value)
    )
  }

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="flex h-full flex-col">
      <SlideOver.Scrollable>
        <Controller
          name="name"
          control={control}
          render={({ field }) => (
            <SlideOverField isRequired error={errors.name?.message}>
              <SlideOverField.Container>
                <SlideOverField.Content>
                  <SlideOverField.Label htmlFor="psychologist-name">
                    Nome do psicólogo
                  </SlideOverField.Label>

                  <SlideOverField.Input id="psychologist-name" {...field} />
                </SlideOverField.Content>

                <SlideOverField.Error />
              </SlideOverField.Container>
            </SlideOverField>
          )}
        />

        <Controller
          name="crp"
          control={control}
          render={({ field }) => (
            <SlideOverField isRequired error={errors.crp?.message}>
              <SlideOverField.Container>
                <SlideOverField.Content>
                  <SlideOverField.Label htmlFor="psychologist-crp">CRP</SlideOverField.Label>

                  <SlideOverField.Input id="psychologist-crp" {...field} />
                </SlideOverField.Content>

                <SlideOverField.Error />
              </SlideOverField.Container>
            </SlideOverField>
          )}
        />

        <Controller
          name="phone"
          control={control}
          render={({ field }) => (
            <SlideOverField isRequired error={errors.phone?.message}>
              <SlideOverField.Container>
                <SlideOverField.Content>
                  <SlideOverField.Label htmlFor="psychologist-phone">Telefone</SlideOverField.Label>

                  <SlideOverField.InputContainer asChild>
                    <InputComponent
                      id="psychologist-phone"
                      {...field}
                      mask={phoneMask}
                      maxLength={15}
                    />
                  </SlideOverField.InputContainer>
                </SlideOverField.Content>

                <SlideOverField.Error />
              </SlideOverField.Container>
            </SlideOverField>
          )}
        />

        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <SlideOverField error={errors.email?.message}>
              <SlideOverField.Container>
                <SlideOverField.Content>
                  <SlideOverField.Label htmlFor="psychologist-email">E-mail</SlideOverField.Label>

                  <SlideOverField.Input id="psychologist-email" {...field} />
                </SlideOverField.Content>

                <SlideOverField.Error />
              </SlideOverField.Container>
            </SlideOverField>
          )}
        />

        <Controller
          name="pricePerSession"
          control={control}
          render={({ field }) => (
            <SlideOverField isRequired error={errors.pricePerSession?.message}>
              <SlideOverField.Container>
                <SlideOverField.Content>
                  <SlideOverField.Label htmlFor="psychologist-price">
                    Valor por sessão (R$)
                  </SlideOverField.Label>

                  <SlideOverField.InputContainer asChild>
                    <InputComponent
                      id="psychologist-price"
                      {...field}
                      mask={currency}
                      inputMode="numeric"
                    />
                  </SlideOverField.InputContainer>
                </SlideOverField.Content>

                <SlideOverField.Error />
              </SlideOverField.Container>
            </SlideOverField>
          )}
        />

        <SlideOverField>
          <SlideOverField.Container>
            <SlideOverField.Content className="w-full flex-col items-stretch justify-start gap-3">
              <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                <SlideOverField.Label className="sm:w-36">Especialidades</SlideOverField.Label>

                <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                  <Controller
                    name="specialtyInput"
                    control={control}
                    render={({ field }) => (
                      <SlideOverField.InputContainer asChild className="w-full">
                        <InputComponent
                          id="psychologist-specialties"
                          placeholder="Digite uma especialidade e clique em incluir"
                          {...field}
                        />
                      </SlideOverField.InputContainer>
                    )}
                  />

                  <ButtonComponent type="button" mode="contained" onClick={handleAddSpecialty}>
                    Incluir
                  </ButtonComponent>
                </div>
              </div>

              {specialties.length === 0 ? (
                <p className="text-sm text-text-light">Nenhuma especialidade adicionada.</p>
              ) : (
                <div className="flex w-full max-w-full flex-wrap items-center gap-2">
                  {specialties.map((specialty) => (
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
            </SlideOverField.Content>
          </SlideOverField.Container>
        </SlideOverField>

        <Controller
          name="bio"
          control={control}
          render={({ field }) => (
            <SlideOverField error={errors.bio?.message}>
              <SlideOverField.Container>
                <SlideOverField.Content>
                  <SlideOverField.Label htmlFor="psychologist-bio">Bio</SlideOverField.Label>

                  <SlideOverField.InputContainer asChild>
                    <textarea
                      id="psychologist-bio"
                      {...field}
                      className="h-28 w-full resize-none rounded-lg border border-stroke px-3 py-2 text-sm text-text focus:border-primary focus:outline-none"
                      placeholder="Conte sobre sua abordagem e experiência"
                    />
                  </SlideOverField.InputContainer>
                </SlideOverField.Content>

                <SlideOverField.Error />
              </SlideOverField.Container>
            </SlideOverField>
          )}
        />
      </SlideOver.Scrollable>

      <SlideOver.Footer>
        <ButtonComponent color="dark-gray" mode="outlined" type="button" onClick={onClose}>
          Cancelar
        </ButtonComponent>

        <ButtonComponent isLoading={isLoading} isDisabled={isSubmitted && !isValid} type="submit">
          {submitTitle}
        </ButtonComponent>
      </SlideOver.Footer>
    </form>
  )
}
