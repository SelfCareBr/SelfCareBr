import { ComponentPropsWithoutRef, MouseEvent } from 'react'

import { Slot } from '@radix-ui/react-slot'
import { useNavigate } from 'react-router-dom'

export type GoBackButtonProps = ComponentPropsWithoutRef<'button'> & {
  delta?: number
  asChild?: boolean
}

export function GoBackButton({ children, delta = -1, asChild, ...props }: GoBackButtonProps) {
  const Component = asChild ? Slot : 'button'

  const navigate = useNavigate()

  function handleClick(e: MouseEvent) {
    e.preventDefault()

    if (delta === 0) return

    navigate(delta)
  }

  return (
    <Component {...props} onClick={handleClick}>
      {children}
    </Component>
  )
}
