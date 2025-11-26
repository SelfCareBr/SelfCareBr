import React, { ComponentPropsWithoutRef } from 'react'

import { twMerge } from 'tailwind-merge'

import { Prancheta } from '../icons/icons'

export type EmptyListComponentProps = ComponentPropsWithoutRef<'div'> & {
  title: string
  message: string
  element?: React.ReactElement | null
}

export function EmptyListComponent({
  element = null,
  message,
  title,
  className,
  ...props
}: EmptyListComponentProps) {
  return (
    <div
      className={twMerge('flex flex-col items-center justify-center gap-4 py-6', className)}
      {...props}
    >
      <Prancheta />

      <h1 className="text-lg font-medium text-text">{title}</h1>

      <span className="text-center text-sm text-text-light">{message}</span>

      {element !== null && <div className="mt-4">{element}</div>}
    </div>
  )
}
