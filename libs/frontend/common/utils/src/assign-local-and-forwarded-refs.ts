import { ForwardedRef, MutableRefObject } from 'react'

export function assignLocalAndForwardedRefs<T = unknown>(
  localRef: MutableRefObject<T | null>,
  forwardedRef: ForwardedRef<T>
) {
  return (ref: T | null) => {
    localRef.current = ref

    if (typeof forwardedRef === 'function') {
      forwardedRef(ref as T | null)
      return
    }

    if (forwardedRef) {
      forwardedRef.current = ref as T | null
    }
  }
}
