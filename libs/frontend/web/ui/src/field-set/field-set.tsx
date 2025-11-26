import {
  ComponentProps,
  ComponentPropsWithoutRef,
  createContext,
  forwardRef,
  Ref,
  useContext,
} from 'react'

import { PropsWithRequiredChildren } from '@frontend/common/types'
import { Slot } from '@radix-ui/react-slot'

type FieldSetInheritedProps = PropsWithRequiredChildren

type FieldSetOwnProps = {
  error?: string | undefined
  isRequired?: boolean
  isDisabled?: boolean
}

export type FieldSetProps = FieldSetOwnProps & FieldSetInheritedProps

type FieldSetContextProps = Required<FieldSetOwnProps> & { hasError: boolean }

const FieldSetContext = createContext({} as FieldSetContextProps)

export const FieldSetProvider = (props: FieldSetProps) => (
  <FieldSetContext.Provider
    value={{
      error: props.error ?? '',
      hasError: !!props.error,
      isDisabled: props.isDisabled ?? false,
      isRequired: props.isRequired ?? false,
    }}
  >
    {props.children}
  </FieldSetContext.Provider>
)

export const FieldSetLabel = (props: ComponentProps<'label'>) => {
  const { isDisabled, isRequired, hasError } = useContext(FieldSetContext)

  return (
    <label
      data-field-error={hasError || undefined}
      data-field-disabled={isDisabled || undefined}
      data-field-required={isRequired || undefined}
      {...props}
    />
  )
}

type InputInheritedProps = ComponentPropsWithoutRef<'input'>

type InputOwnProps = {
  asChild?: boolean
}

type InputProps = InputInheritedProps & InputOwnProps

function FieldInputWithoutRef({ asChild, ...props }: InputProps, ref: Ref<HTMLInputElement>) {
  const Component = asChild ? Slot : 'input'
  const { isDisabled, isRequired, hasError } = useContext(FieldSetContext)
  return (
    <Component
      ref={ref}
      data-field-error={hasError || undefined}
      data-field-disabled={isDisabled || undefined}
      data-field-required={isRequired || undefined}
      {...props}
    />
  )
}

export const FieldSetInput = forwardRef(FieldInputWithoutRef)

export const FieldSetError = (props: ComponentPropsWithoutRef<'span'>) => {
  const { isDisabled, isRequired, error, hasError } = useContext(FieldSetContext)
  return hasError ? (
    <span
      data-field-error={hasError || undefined}
      data-field-disabled={isDisabled || undefined}
      data-field-required={isRequired || undefined}
      {...props}
    >
      {error}
    </span>
  ) : null
}

export const useFieldSetContext = () => useContext(FieldSetContext)

export const FieldSet = Object.assign(FieldSetProvider, {
  Label: FieldSetLabel,
  Input: FieldSetInput,
  Error: FieldSetError,
  useFieldSetContext,
})
