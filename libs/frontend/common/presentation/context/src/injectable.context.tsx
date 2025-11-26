import { createContext, useContext, useRef } from 'react'

import { InjectablesLocator } from '@frontend/common/helpers/injectables-locator'

export const InjectablesContext = createContext<InjectablesLocator>({} as InjectablesLocator)

export function useInjectable<T>(dependencyKey: string) {
  const isLoaded = useRef<boolean>(false)
  const injectable = useRef<T>({} as T)
  const locator = useContext(InjectablesContext)

  if (isLoaded.current) {
    return injectable.current
  }

  injectable.current = locator.get(dependencyKey)() as T
  isLoaded.current = true
  return injectable.current
}
