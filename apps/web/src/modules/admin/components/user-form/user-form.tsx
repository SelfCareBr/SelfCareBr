import { ValidationBuilder } from '@frontend/common/helpers/validation-builder'
import { ValidationComposite } from '@frontend/common/helpers/validation-composite'
import { useValidationResolver } from '@frontend/common/presentation/hooks'
import { cpfMask, phoneMask } from '@frontend/common/utils'
import {
  ButtonComponent,
  FieldSet,
  ImagePicker,
  InputComponent,
  SlideOver,
  SlideOverField,
} from '@frontend/web/ui'
import { Controller, UseFormReset, useForm } from 'react-hook-form'

export type FormDataUser = {
  name: string
  cpf: string
  phone: string
  email: string | null
  avatarFile: File | null
}

const userFormValidation = ValidationComposite.build(
  ...ValidationBuilder.field('avatarFile').fileType().build(),
  ...ValidationBuilder.field('name').required().min(2).name().familyName().build(),
  ...ValidationBuilder.field('cpf').required().cpf().build(),
  ...ValidationBuilder.field('phone').phone().required().build(),
  ...ValidationBuilder.field('email').required().email().build()
)

export type UserFormProps = {
  submitTitle: string
  values?: Partial<FormDataUser>
  avatarUri?: string | undefined
  isLoading: boolean
  onClose: () => void
  onSubmit: (formData: FormDataUser) => void
}

export type UserFormRefProps = {
  reset: UseFormReset<FormDataUser>
}

export function UserForm({
  avatarUri,
  submitTitle,
  values: { avatarFile, name, cpf, phone, email } = {} as Partial<FormDataUser>,
  isLoading,
  onClose,
  onSubmit,
}: UserFormProps) {
  const resolver = useValidationResolver(userFormValidation)

  const {
    control,
    handleSubmit,
    formState: { isSubmitted, isValid, errors },
  } = useForm<FormDataUser>({
    resolver,
    defaultValues: {
      avatarFile: avatarFile ?? null,
      name: name ?? '',
      phone,
      email,
      cpf,
    },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex h-full flex-col">
      <SlideOver.Scrollable>
        <Controller
          name="avatarFile"
          control={control}
          render={({ field }) => (
            <SlideOverField error={errors.avatarFile?.message}>
              <SlideOverField.Container>
                <SlideOverField.Content>
                  <SlideOverField.Label>Foto do usuário</SlideOverField.Label>

                  <div className="flex w-72 flex-col">
                    <ImagePicker uri={avatarUri} {...field} />

                    <FieldSet.Error className="mt-2 self-center text-sm" />
                  </div>
                </SlideOverField.Content>
              </SlideOverField.Container>
            </SlideOverField>
          )}
        />

        <Controller
          name="name"
          control={control}
          render={({ field }) => (
            <SlideOverField isRequired error={errors.name?.message}>
              <SlideOverField.Container>
                <SlideOverField.Content>
                  <SlideOverField.Label htmlFor="name">Nome do usuário</SlideOverField.Label>

                  <SlideOverField.Input id="name" {...field} />
                </SlideOverField.Content>

                <SlideOverField.Error />
              </SlideOverField.Container>
            </SlideOverField>
          )}
        />

        <Controller
          name="cpf"
          control={control}
          render={({ field }) => (
            <SlideOverField isRequired error={errors.cpf?.message}>
              <SlideOverField.Container>
                <SlideOverField.Content>
                  <SlideOverField.Label htmlFor="cpf">CPF</SlideOverField.Label>

                  <SlideOverField.InputContainer asChild>
                    <InputComponent id="cpf" {...field} mask={cpfMask} maxLength={14} />
                  </SlideOverField.InputContainer>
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
                  <SlideOverField.Label htmlFor="phone">Telefone</SlideOverField.Label>

                  <SlideOverField.InputContainer asChild>
                    <InputComponent
                      id="phone"
                      {...field}
                      data-cy="phone-field"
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
            <SlideOverField isRequired error={errors.email?.message}>
              <SlideOverField.Container>
                <SlideOverField.Content>
                  <SlideOverField.Label htmlFor="email">Email</SlideOverField.Label>

                  <SlideOverField.InputContainer asChild>
                    <InputComponent id="email" {...field} />
                  </SlideOverField.InputContainer>
                </SlideOverField.Content>

                <SlideOverField.Error />
              </SlideOverField.Container>
            </SlideOverField>
          )}
        />
      </SlideOver.Scrollable>

      <SlideOver.Footer>
        <ButtonComponent color="dark-gray" mode="outlined" onClick={onClose} type="button">
          Cancelar
        </ButtonComponent>

        <ButtonComponent isLoading={isLoading} isDisabled={isSubmitted && !isValid}>
          {submitTitle}
        </ButtonComponent>
      </SlideOver.Footer>
    </form>
  )
}
