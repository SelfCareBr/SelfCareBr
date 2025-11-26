import { ComponentPropsWithRef, forwardRef } from 'react'

type RadioButtonInheritedProps = Omit<ComponentPropsWithRef<'input'>, 'type'>

export type RadioButtonProps = RadioButtonInheritedProps

export const RadioButton = forwardRef<HTMLInputElement, RadioButtonProps>(
  ({ id, ...props }, ref) => {
    return (
      <div className="relative flex size-6 items-center justify-center">
        <input
          ref={ref}
          type="radio"
          id={id}
          className="peer size-6 appearance-none items-center justify-center rounded-full border border-stroke outline-offset-1 checked:border-2 checked:border-primary focus:outline-primary checked:focus:outline-primary/10"
          {...props}
        />

        <span className="invisible absolute size-3 rounded-3xl bg-primary peer-checked:visible" />
      </div>
    )
  }
)
