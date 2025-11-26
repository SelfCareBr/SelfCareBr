import { useState } from 'react'

import { ValidationBuilder } from '@frontend/common/helpers/validation-builder'
import { ValidationComposite } from '@frontend/common/helpers/validation-composite'
import { useValidationResolver } from '@frontend/common/presentation/hooks'
import { ButtonComponent, PinInput } from '@frontend/web/ui'
import { useForm, Controller } from 'react-hook-form'

import { TimerBar } from '../../../auth/components/timer-bar/timer-bar'

const codeConfirmationValidation = ValidationComposite.build(
  ...ValidationBuilder.field('confirmationCode').required().build()
)

type CodeConfirmationFormProps = {
  displayValue: string
  onResend: () => Promise<void>
  onConfirm: ({ confirmationCode }: { confirmationCode: string }) => Promise<void>
  isLoading: boolean
  onCancel: () => void
}

export function CodeConfirmationForm({
  displayValue,
  onResend,
  onConfirm,
  isLoading,
  onCancel,
}: CodeConfirmationFormProps) {
  const [disabled, setDisabled] = useState(true)

  const resolver = useValidationResolver(codeConfirmationValidation)
  const { control, handleSubmit, reset } = useForm<{ confirmationCode: string }>({
    resolver,
  })

  return (
    <form onSubmit={handleSubmit(onConfirm)} className="w-full">
      <span className="m-6 flex flex-col text-nowrap rounded-md border border-stroke p-4 text-center text-2xl font-semibold text-light-gray">
        {displayValue}
      </span>

      <div>
        <div className="mb-10 flex w-full justify-center">
          <Controller
            name="confirmationCode"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <PinInput
                length={6}
                value={field.value}
                onChange={(pin, isComplete) => {
                  field.onChange(pin)
                  setDisabled(!isComplete)
                }}
              />
            )}
          />
        </div>

        <TimerBar
          duration={90}
          onReset={async () => {
            reset()
            await onResend()
          }}
        />
      </div>

      <div className="mt-6 flex space-x-6 pt-4">
        <ButtonComponent
          mode="outlined"
          color="dark-gray"
          fullWidth
          onClick={onCancel}
          type="button"
        >
          Cancelar
        </ButtonComponent>

        <ButtonComponent isLoading={isLoading} isDisabled={disabled} fullWidth>
          Confirmar Código
        </ButtonComponent>
      </div>
    </form>
  )
}
