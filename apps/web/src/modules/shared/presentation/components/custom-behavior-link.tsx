import { ComponentProps, MouseEvent } from 'react'

import { Link } from 'react-router-dom'

type CustomBehaviorLinkProps = Omit<ComponentProps<typeof Link>, 'to'> & {
  to?: string
}

export function CustomBehaviorLink({ to, onClick, ...props }: CustomBehaviorLinkProps) {
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    e.stopPropagation()
    onClick?.(e)
  }
  return <Link {...props} to={to ?? ''} onClick={handleClick} />
}
