import { MutableRefObject } from 'react'

import { assignLocalAndForwardedRefs } from './assign-local-and-forwarded-refs'

describe(assignLocalAndForwardedRefs.name, () => {
  test('deve fazer assign para localRef e forwardedRef', () => {
    const localRef = {
      current: null,
    }

    const forwardedRef = {
      current: null,
    }

    const refValue = 'any_ref'

    const assign = assignLocalAndForwardedRefs(localRef, forwardedRef)

    assign(refValue)

    expect(localRef.current).toBe(refValue)
    expect(forwardedRef.current).toBe(refValue)
  })

  test('deve chamar forwardedRef com a referência se forwardedRef for uma função', () => {
    const forwardedRefSpy = vi.fn()

    const refValue = 'any_ref'

    const assign = assignLocalAndForwardedRefs({} as MutableRefObject<unknown>, forwardedRefSpy)

    assign(refValue)

    expect(forwardedRefSpy).toHaveBeenCalledWith(refValue)
  })
})
