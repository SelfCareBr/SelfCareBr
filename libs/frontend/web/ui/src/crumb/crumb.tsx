import { PropsWithChildren, ReactNode } from 'react'

import { IconContext } from 'react-icons'
import { twMerge } from 'tailwind-merge'

export type CrumbProps = PropsWithChildren<{
  icon?: ReactNode
  isActive: boolean
  isLoading?: boolean
}>

export function Crumb({ icon = null, isActive, isLoading, children }: CrumbProps) {
  if (isLoading) return <div className="h-4 w-20 animate-pulse rounded-md bg-text-light/25" />

  return (
    <span
      className={twMerge(
        'flex items-center gap-2 text-text-light text-base font-medium',
        isActive && 'text-title'
      )}
    >
      {icon !== null && (
        <IconContext.Provider value={{ className: 'size-6' }}>{icon}</IconContext.Provider>
      )}

      {children}
    </span>
  )
}

type MakePathCrumbElementOptions = {
  icon?: ReactNode
}

export function makePathCrumbElement(
  title: string,
  { icon = null }: MakePathCrumbElementOptions = {}
) {
  return (props: Pick<CrumbProps, 'isActive'>) => (
    <Crumb {...props} icon={icon}>
      {title}
    </Crumb>
  )
}
