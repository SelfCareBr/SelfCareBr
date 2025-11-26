import { useState } from 'react'

export type ScreenCurrentActionState<T, K = ''> = {
  status: 'creating' | 'removing' | 'updating' | 'idle' | K
  item?: T
}

export type UseScreenCurrentActionState<T, K = ''> = {
  initialState?: ScreenCurrentActionState<T, K>
}

export type ScreenActionDispatcher<T, K = ''> = (input: ScreenCurrentActionState<T, K>) => void

export function useScreenCurrentActionState<T, K = ''>(config?: UseScreenCurrentActionState<T, K>) {
  const [screenCurrentActionState, setScreenCurrentActionState] = useState<
    ScreenCurrentActionState<T, K>
  >(
    config?.initialState ?? {
      status: 'idle',
    }
  )

  function dispatchScreenAction({ status, item }: ScreenCurrentActionState<T, K>) {
    setScreenCurrentActionState({
      status,
      item,
    })
  }

  return { screenCurrentActionState, dispatchScreenAction }
}
