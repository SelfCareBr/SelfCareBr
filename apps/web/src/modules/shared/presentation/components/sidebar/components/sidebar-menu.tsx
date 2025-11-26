import React, { ReactNode } from 'react'

import { Collapsible } from '@frontend/web/ui'
import { useLocation } from 'react-router-dom'
import { twMerge } from 'tailwind-merge'
import { tv } from 'tailwind-variants'

import { SideBarMenuConfig } from '../config/sidebar-menus.config'

export type SideBarMenuProps = SideBarMenuConfig & {
  children: ReactNode
  onClick: () => void
}

export function SidebarMenu({ icon, title, path, isActive, onClick, children }: SideBarMenuProps) {
  const { pathname } = useLocation()

  const isActiveValue = isActive ? isActive(pathname) : defaultIsActive(pathname, path)

  const hasChildren = React.Children.count(children) > 0

  return (
    <Collapsible defaultOpen={isActiveValue}>
      <Collapsible.Trigger
        className={twMerge(sidebarMenuStyles({ isSelected: isActiveValue }))}
        onClick={onClick}
      >
        {icon}

        <span>{title}</span>

        {hasChildren && <Collapsible.Chevron className="ml-auto" />}
      </Collapsible.Trigger>

      <Collapsible.Content className="mx-6">{children}</Collapsible.Content>
    </Collapsible>
  )
}

const sidebarMenuStyles = tv({
  base: 'mt-6 flex w-48 items-center gap-2 rounded-lg p-2 text-base',
  variants: {
    isSelected: {
      true: 'rounded-lg bg-primary/5 text-primary shadow-sm',
    },
  },
})

const defaultIsActive = (location: string, path: string) => location.includes(path)
