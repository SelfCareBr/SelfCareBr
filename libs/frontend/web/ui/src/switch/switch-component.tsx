import { ComponentPropsWithRef, forwardRef } from 'react'

type SwitchComponentInheritedProps = Omit<ComponentPropsWithRef<'input'>, 'type'>

export type SwitchComponentProps = SwitchComponentInheritedProps

export const SwitchComponent = forwardRef<HTMLInputElement, SwitchComponentProps>(
  ({ ...props }, ref) => {
    return (
      <>
        <input ref={ref} type="checkbox" className="peer sr-only" {...props} />

        <div
          className="relative flex h-6 w-11 cursor-pointer items-center rounded-full bg-light-gray after:absolute
          after:start-[2px] after:top-[2px]
          after:size-5 after:rounded-full after:bg-white after:transition-all
          after:content-[''] peer-checked:bg-primary peer-checked:after:translate-x-full
          peer-checked:after:border-primary peer-[:disabled]:cursor-not-allowed peer-[:disabled]:opacity-50 rtl:peer-checked:after:-translate-x-full dark:bg-light-gray"
        />
      </>
    )
  }
)
