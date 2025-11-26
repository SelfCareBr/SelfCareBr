import { ComponentPropsWithoutRef, ReactNode } from 'react'

import { Menu } from '@headlessui/react'
import { IconContext } from 'react-icons'
import { twMerge } from 'tailwind-merge'

export type DropdownItemProps = ComponentPropsWithoutRef<'button'> & {
  icon?: ReactNode
}

export function DropdownItem({ icon, children, disabled, ...props }: DropdownItemProps) {
  const isDisabled = !!disabled

  return (
    <Menu.Item>
      <button
        className={twMerge(
          'flex w-full gap-2 rounded-md p-4 text-base font-medium hover:bg-primary/10',
          isDisabled ? 'opacity-30' : ''
        )}
        disabled={isDisabled}
        {...props}
      >
        {icon && (
          <IconContext.Provider value={{ className: 'h-6 w-6' }}>{icon}</IconContext.Provider>
        )}

        <span className="block text-nowrap">{children}</span>
      </button>
    </Menu.Item>
  )
}
