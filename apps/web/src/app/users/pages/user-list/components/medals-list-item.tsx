import React, { SVGProps } from 'react'

import { BronzeMedal, GoldenMedal, SilverMedal, Ban } from '@frontend/web/ui'
import { twMerge } from 'tailwind-merge'

export type MedalsComponentProps = {
  className?: string
  status: string
}

export type MedalsPropsMap = {
  title: string
  icon: (props: SVGProps<SVGSVGElement>) => JSX.Element
}

export const medalPropsMap: Record<string, MedalsPropsMap> = {
  gold: {
    title: 'Ouro',
    icon: (props) => <GoldenMedal {...props} />,
  },
  silver: {
    title: 'Prata',
    icon: (props) => <SilverMedal {...props} />,
  },
  bronze: {
    title: 'Bronze',
    icon: (props) => <BronzeMedal {...props} />,
  },
  none: {
    title: 'Sem Assinatura',
    icon: (props) => <Ban {...props} />,
  },
} as const

export function MedalsComponent({ className, status }: MedalsComponentProps) {
  const Icon = medalPropsMap[status].icon

  return (
    <div className={twMerge('flex items-center gap-2 px-2 py-1 text-sm text-dark-gray', className)}>
      <Icon className="size-6" />

      <span>{medalPropsMap[status].title}</span>
    </div>
  )
}
