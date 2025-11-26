import { Children, Fragment, MouseEvent } from 'react'

import { PropsWithRequiredChildren } from '@frontend/common/types'
import { Menu } from '@headlessui/react'
import { twMerge } from 'tailwind-merge'

export type DropDownRootProps = PropsWithRequiredChildren & {
  onClick?: (e: MouseEvent) => void
  className?: string
}

export function DropdownRoot({ children, onClick, className }: DropDownRootProps) {
  const childrenArray = Children.toArray(children)

  if (childrenArray.length !== 2) throw new Error('Menu should have two children')

  const [button, items] = childrenArray

  function handleClick(e: MouseEvent) {
    e.preventDefault()
    if (onClick) onClick(e)
  }

  return (
    <Menu as="div" className={twMerge('relative', className)} onClick={handleClick}>
      <Menu.Button as={Fragment}>{button}</Menu.Button>

      {items}
    </Menu>
  )
}
