import React, { ComponentProps, createContext, useContext } from 'react'

import { WithSlotComponent } from '@frontend/common/types'
import { Slot } from '@radix-ui/react-slot'
import { IconContext } from 'react-icons'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

type TextFieldInheritedProps = ComponentProps<'div'>

type TextFieldOwnProps = {
  error?: string
  isRequired?: boolean
  isDisabled?: boolean
}

export type TextFieldProps = TextFieldOwnProps & TextFieldInheritedProps

type TextFieldContextProps = TextFieldOwnProps

const TextFieldContext = createContext({} as TextFieldContextProps)

const useTextFieldContext = () => useContext(TextFieldContext)

const Root = (props: TextFieldProps) => {
  return (
    <TextFieldContext.Provider
      value={{
        error: props.error,
        isDisabled: props.isDisabled ?? false,
        isRequired: props.isRequired ?? false,
      }}
    >
      <div
        data-input-disabled={props.isDisabled || undefined}
        data-input-error={!!props.error || undefined}
        data-input-required={props.isRequired}
        {...props}
        className={twMerge(getStyles().root(), props.className)}
      />
    </TextFieldContext.Provider>
  )
}

type InputContainerProps = ComponentProps<'div'> & WithSlotComponent

const Label = (props: ComponentProps<'label'>) => {
  return <label {...props} className={twMerge(getStyles().label(), props.className)} />
}

const Container = ({ asChild, ...props }: InputContainerProps) => {
  const Component = asChild ? Slot : 'div'
  return (
    <IconContext.Provider value={{ className: getStyles().icon() }}>
      <Component {...props} className={twMerge(getStyles().inputContainer(), props.className)} />
    </IconContext.Provider>
  )
}

type InputProps = ComponentProps<'input'> & WithSlotComponent

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ asChild, ...props }, ref) => {
  const Component = asChild ? Slot : 'input'
  return (
    <Component ref={ref} {...props} className={twMerge(getStyles().input(), props.className)} />
  )
})

const Error = (props: ComponentProps<'span'>) => {
  const { error } = useTextFieldContext()
  return error ? (
    <span {...props} className={twMerge(getStyles().error(), props.className)}>
      {error}
    </span>
  ) : null
}

const getStyles = tv({
  slots: {
    root: 'group/text-field flex flex-col gap-2',
    label:
      'text-lg after:invisible after:ml-1 after:align-middle after:text-sm after:text-primary after:content-["*"] group-data-[input-required]/text-field:after:visible',
    inputContainer:
      'flex select-none items-center gap-2 rounded-lg border border-text-light bg-transparent bg-none p-3 focus-within:border-primary group-data-[input-error]/text-field:border-warning group-data-[input-error]/text-field:focus-within:border-warning',
    icon: 'size-6 text-text-light',
    input:
      'w-full select-none rounded-md border-none bg-transparent text-base text-text-light outline-none',
    error: 'ml-auto text-xs text-warning',
  },
})

export const TextField = Object.assign(Root, {
  Container,
  Input,
  Label,
  Error,
  getStyles,
})
