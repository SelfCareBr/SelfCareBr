import { ValidationBuilder } from '@frontend/common/helpers/validation-builder'
import { ValidationComposite } from '@frontend/common/helpers/validation-composite'
import { useValidationResolver } from '@frontend/common/presentation/hooks'
import { ButtonComponent, FieldSet, ImagePicker, SlideOverField } from '@frontend/web/ui'
import { Controller, useForm } from 'react-hook-form'

export const AvatarProfileFormValidation = ValidationComposite.build(
  ...ValidationBuilder.field('avatar').fileType().build()
)

export type AvatarProfileFormDataSubmitOutput = {
  avatar: File | null
}

export type AvatarProfileFormProps = {
  submitTitle: string
  avatarUri?: string | null
  isLoading?: boolean
  onSubmit: (formData: AvatarProfileFormDataSubmitOutput) => void
  onClose: () => void
  avatarLabel?: string
}

export function AvatarProfileForm({
  submitTitle,
  onSubmit,
  onClose,
  avatarUri,
  isLoading,
  avatarLabel,
}: AvatarProfileFormProps) {
  const resolver = useValidationResolver(AvatarProfileFormValidation)

  const {
    handleSubmit,
    control,
    formState: { errors, isSubmitted, isValid },
  } = useForm<AvatarProfileFormDataSubmitOutput>({
    resolver,
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex size-full flex-col">
      <div className="overflow-y-auto px-6">
        <Controller
          name="avatar"
          control={control}
          render={({ field }) => (
            <>
              <div className="border-t border-stroke"></div>

              <SlideOverField error={errors.avatar?.message}>
                <SlideOverField.Container>
                  <SlideOverField.Content>
                    <SlideOverField.Label>{avatarLabel ?? 'Foto do usuário'}</SlideOverField.Label>

                    <div className="flex w-72 flex-col">
                      <ImagePicker uri={avatarUri ?? undefined} {...field} />

                      <FieldSet.Error className="mt-2 self-center text-sm text-primary" />
                    </div>
                  </SlideOverField.Content>
                </SlideOverField.Container>
              </SlideOverField>
            </>
          )}
        />
      </div>

      <div className="mt-4 flex items-center justify-end gap-4 bg-shape px-6 pb-6">
        <ButtonComponent color="dark-gray" mode="outlined" type="button" onClick={onClose}>
          Cancelar
        </ButtonComponent>

        <ButtonComponent
          isLoading={isLoading}
          type="submit"
          isDisabled={isSubmitted && !isValid}
          data-cy="company-person-submit-button"
        >
          {submitTitle}
        </ButtonComponent>
      </div>
    </form>
  )
}
