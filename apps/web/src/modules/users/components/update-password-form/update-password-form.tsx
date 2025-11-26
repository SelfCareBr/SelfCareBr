import { ValidationBuilder } from '@frontend/common/helpers/validation-builder'
import { ValidationComposite } from '@frontend/common/helpers/validation-composite'
import { useValidationResolver } from '@frontend/common/presentation/hooks'
import { ButtonComponent, Eye, EyeOff, IconButtonComponent, SlideOverField } from '@frontend/web/ui'
import { Controller, useForm } from 'react-hook-form'

import { useToggleMultipleHidePassword } from '../../hooks/use-toggle-multiple-hide-password'

export type UpdatePasswordFormData = {
  newPassword: string
  confirmNewPassword: string
}

const UpdatePasswordFormValidation = ValidationComposite.build(
  ...ValidationBuilder.field('newPassword').required().build(),
  ...ValidationBuilder.field('confirmNewPassword')
    .equalString('newPassword', 'As senhas informadas estão diferentes')
    .required()
    .build()
)

export type UpdatePasswordFormProps = {
  submitTitle: string
  isLoading: boolean
  onSubmit: (data: UpdatePasswordFormData) => void
  onDismiss: () => void
}

export function UpdatePasswordForm({
  submitTitle,
  isLoading,
  onSubmit,
  onDismiss,
}: UpdatePasswordFormProps) {
  const resolver = useValidationResolver(UpdatePasswordFormValidation)

  const { hasLabelType, toggleHidePassword } = useToggleMultipleHidePassword()

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitted, isValid },
  } = useForm<UpdatePasswordFormData>({ resolver })

  const newPassword = watch('newPassword')

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex h-full flex-col">
      <div className="flex h-full w-[39.25rem] flex-col px-6">
        <Controller
          name="newPassword"
          control={control}
          render={({ field }) => (
            <SlideOverField isRequired error={errors.newPassword?.message}>
              <SlideOverField.Container>
                <SlideOverField.Content>
                  <SlideOverField.Label htmlFor="new-password">Nova Senha</SlideOverField.Label>

                  <SlideOverField.InputContainer>
                    <input
                      {...field}
                      id="new-password"
                      type={hasLabelType('newPassword')}
                      className="w-full outline-none"
                    />

                    <IconButtonComponent type="button" mode="transparent" className="p-0">
                      {hasLabelType('newPassword') === 'text' ? (
                        <Eye
                          onClick={() => toggleHidePassword('newPassword')}
                          aria-label="Esconder nova senha"
                        />
                      ) : (
                        <EyeOff
                          onClick={() => toggleHidePassword('newPassword')}
                          aria-label="Mostrar nova senha"
                        />
                      )}
                    </IconButtonComponent>
                  </SlideOverField.InputContainer>
                </SlideOverField.Content>

                <SlideOverField.Error />
              </SlideOverField.Container>
            </SlideOverField>
          )}
        />

        <Controller
          name="confirmNewPassword"
          control={control}
          render={({ field }) => (
            <SlideOverField
              isRequired
              isDisabled={!newPassword}
              error={errors.confirmNewPassword?.message}
            >
              <SlideOverField.Container>
                <SlideOverField.Content>
                  <SlideOverField.Label htmlFor="confirm-new-password">
                    Confirmar Nova Senha
                  </SlideOverField.Label>

                  <SlideOverField.InputContainer>
                    <input
                      {...field}
                      disabled={!newPassword}
                      id="confirm-new-password"
                      type={hasLabelType('confirmNewPassword')}
                      className="w-full outline-none"
                    />

                    <IconButtonComponent
                      type="button"
                      mode="transparent"
                      isDisabled={!newPassword}
                      className="p-0"
                    >
                      {hasLabelType('confirmNewPassword') === 'text' ? (
                        <Eye
                          onClick={() => toggleHidePassword('confirmNewPassword')}
                          aria-label="Esconder nova senha"
                        />
                      ) : (
                        <EyeOff
                          onClick={() => toggleHidePassword('confirmNewPassword')}
                          aria-label="Mostrar nova senha"
                        />
                      )}
                    </IconButtonComponent>
                  </SlideOverField.InputContainer>
                </SlideOverField.Content>

                <SlideOverField.Error />
              </SlideOverField.Container>
            </SlideOverField>
          )}
        />
      </div>

      <div className="mt-4 flex items-center justify-end gap-4 px-6 pb-6">
        <ButtonComponent color="dark-gray" mode="outlined" onClick={onDismiss} type="button">
          Cancelar
        </ButtonComponent>

        <ButtonComponent isLoading={isLoading} isDisabled={isSubmitted && !isValid}>
          {submitTitle}
        </ButtonComponent>
      </div>
    </form>
  )
}
