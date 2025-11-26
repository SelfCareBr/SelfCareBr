import React, { ComponentProps } from 'react'

import { WithSlotComponent } from '@frontend/common/types'
import { Slot } from '@radix-ui/react-slot'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import {
  FieldSetError,
  FieldSetInput,
  FieldSetLabel,
  FieldSetProvider,
  useFieldSetContext,
} from '../field-set/field-set'

const Container = (props: ComponentProps<'div'>) => {
  const { isDisabled } = useFieldSetContext()

  return (
    <div
      data-field-disabled={isDisabled || undefined}
      className={twMerge(
        'border-b border-stroke flex flex-col py-6 px-2 data-[field-disabled]:opacity-30',
        props.className
      )}
      {...props}
    />
  )
}

const Content = ({ className, ...props }: ComponentProps<'div'>) => (
  <div className={twMerge('flex items-center justify-between gap-6', className)} {...props} />
)

const Label = (props: ComponentProps<typeof FieldSetLabel>) => {
  return <FieldSetLabel {...props} className={twMerge(getStyles().label(), props.className)} />
}

const Input = (props: ComponentProps<typeof FieldSetInput>) => {
  const className = twMerge(getStyles().inputContainer(), props.className)
  return <FieldSetInput {...props} className={className} />
}

type InputContainerProps = ComponentProps<'div'> & WithSlotComponent

const InputContainer = ({ asChild, ...props }: InputContainerProps) => {
  const { hasError } = useFieldSetContext()

  const Component = asChild ? Slot : 'div'

  return (
    <Component
      data-field-error={hasError || undefined}
      {...props}
      className={twMerge(getStyles().inputContainer(), props.className)}
    />
  )
}

const Error = (props: ComponentProps<typeof FieldSetError>) => {
  return <FieldSetError className={twMerge(getStyles().error())} {...props} />
}

export const getStyles = tv({
  slots: {
    label:
      'text-sm after:invisible after:ml-1 after:align-middle after:text-primary after:content-["*"] data-[field-required]:after:visible',
    inputContainer:
      'flex w-72 items-center rounded-lg border border-text-light p-3 outline-none focus-within:border-primary focus:border-primary data-[field-error]:border-warning data-[field-error]:focus-within:border-warning data-[field-error]:focus:border-warning',
    error: 'ml-auto mt-2 text-xs text-warning',
    textarea: 'h-full resize-none rounded-lg outline-none',
  },
})

export const SlideOverField = Object.assign(FieldSetProvider.bind({}), {
  Container,
  Content,
  Label,
  Input,
  InputContainer,
  Error,
  getStyles,
})
