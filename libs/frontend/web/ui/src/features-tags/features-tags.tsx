import React from 'react'

import { twMerge } from 'tailwind-merge'

import { Leaf, RestaurantOutline } from '../icons/icons'

export type FeatureTagsComponentProps = {
  className: string
  status: string
}

type FeatureTagsPropsMap = {
  title: string
  icon: React.ReactNode
}

export const featureTagsPropsMap: Record<string, FeatureTagsPropsMap> = {
  vegetarian: {
    title: 'Vegetariano',
    icon: <Leaf />,
  },
  gourmet: {
    title: 'Gourmet',
    icon: <RestaurantOutline />,
  },
} as const

export function FeatureTagsComponent({ className, status }: FeatureTagsComponentProps) {
  return (
    <div
      className={twMerge(
        'flex items-center gap-2 rounded bg-light-gray/10 px-2 py-1 text-sm text-dark-gray rounded-xl',
        className
      )}
    >
      {featureTagsPropsMap[status].icon}

      <span>{featureTagsPropsMap[status].title}</span>
    </div>
  )
}
