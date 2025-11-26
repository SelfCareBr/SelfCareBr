import { ComponentPropsWithoutRef } from 'react'

import { twMerge } from 'tailwind-merge'

export type MultiSelectRootProps = Omit<ComponentPropsWithoutRef<'div'>, 'onChange'>

export function MultiSelectRoot({ className, children }: MultiSelectRootProps) {
  return (
    <div className={twMerge('flex flex-col gap-4 flex-1 overflow-y-auto', className)}>
      {children}
    </div>
  )
}
