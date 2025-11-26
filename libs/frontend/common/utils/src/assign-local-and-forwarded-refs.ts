import { ForwardedRef, MutableRefObject } from 'react'

export function assignLocalAndForwardedRefs(
  localRef: MutableRefObject<unknown>,
  forwardedRef: ForwardedRef<any>
) {
  return (ref: unknown) => {
    localRef.current = ref

    if (typeof forwardedRef === 'function') {
      forwardedRef(ref)
      return
    }

    if (forwardedRef !== null) {
      forwardedRef.current = ref
    }
  }
}
