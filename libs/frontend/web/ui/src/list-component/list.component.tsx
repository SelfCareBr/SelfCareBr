import React, { ReactNode, UIEvent } from 'react'

import { isFunction } from '@frontend/common/utils'
import { twMerge } from 'tailwind-merge'

import { Spinner } from '../spinner/spinner'

type Item<T> = {
  item: T
  index: number
}

export interface ListComponentProps<T extends object> {
  data?: T[]
  keyExtractor: (item: T) => string | number
  isLoading?: boolean
  isError?: boolean
  ListEmptyComponent?: () => JSX.Element
  ListErrorComponent?: () => JSX.Element
  ListLoadingComponent?: () => JSX.Element
  ListFooterComponent?: () => ReactNode
  renderItem: ({ item, index }: Item<T>) => JSX.Element
  className?: string
  onScrollReachedBottom?: () => void
}

export function ListComponent<T extends object>({
  data,
  keyExtractor,
  renderItem,
  onScrollReachedBottom,
  isError,
  isLoading,
  ListErrorComponent,
  ListEmptyComponent,
  ListLoadingComponent,
  ListFooterComponent,
  className,
}: ListComponentProps<T>) {
  const isEmpty = !data?.length

  const handleScroll = (e: UIEvent<HTMLUListElement>) => {
    const target = e.target as HTMLUListElement
    if (target.scrollHeight - target.scrollTop === target.clientHeight) {
      if (onScrollReachedBottom) onScrollReachedBottom()
    }
  }

  return (
    <ul
      onScroll={handleScroll}
      className={twMerge(
        'flex flex-1 flex-col overflow-auto',
        (isEmpty || isLoading) && 'items-center justify-center',
        className
      )}
    >
      {(() => {
        if (isLoading)
          return isFunction(ListLoadingComponent) ? (
            <ListLoadingComponent />
          ) : (
            <Spinner aria-label="Carregando Lista" size="lg" />
          )

        if (isError && isFunction(ListErrorComponent)) return <ListErrorComponent />

        if (isEmpty && isFunction(ListEmptyComponent)) return <ListEmptyComponent />

        return (
          <>
            {data?.map((item, index) => (
              <li className="w-full" key={keyExtractor(item)}>
                {renderItem({ item, index })}{' '}
              </li>
            ))}

            {isFunction(ListFooterComponent) && <ListFooterComponent />}
          </>
        )
      })()}
    </ul>
  )
}
