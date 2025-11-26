import { useEffect, useRef, useState, useCallback } from 'react'

export function useCountdown(durationMs: number, onComplete?: () => void) {
  const [remaining, setRemaining] = useState(durationMs)
  const startTimeRef = useRef<number | null>(null)
  const rafRef = useRef<number | null>(null)

  const reset = useCallback(() => {
    startTimeRef.current = performance.now()
    setRemaining(durationMs)

    const tick = () => {
      if (startTimeRef.current === null) return
      const elapsed = performance.now() - startTimeRef.current
      const newRem = Math.max(0, durationMs - elapsed)
      setRemaining(newRem)
      if (newRem > 0) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        onComplete?.()
      }
    }

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current)
    }
    rafRef.current = requestAnimationFrame(tick)
  }, [durationMs, onComplete])

  useEffect(() => {
    reset()
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [reset])

  return { remaining, reset }
}
