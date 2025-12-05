import { MouseEvent, useCallback, useEffect, useRef, useState } from 'react'

export function useMouse<T extends HTMLElement>(
  options: { resetOnExit?: boolean } = { resetOnExit: false }
) {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const ref = useRef<T>(null)

  const setMousePosition = useCallback((event: MouseEvent<HTMLElement>) => {
    if (ref.current) {
      const rect = event.currentTarget.getBoundingClientRect()

      const x = Math.max(
        0,
        Math.round(event.pageX - rect.left - (window.pageXOffset || window.scrollX))
      )

      const y = Math.max(
        0,
        Math.round(event.pageY - rect.top - (window.pageYOffset || window.scrollY))
      )

      setPosition({ x, y })
    } else {
      setPosition({ x: event.clientX, y: event.clientY })
    }
  }, [])

  const resetMousePosition = () => setPosition({ x: 0, y: 0 })

  useEffect(() => {
    const element = ref?.current ? ref.current : document
    const mouseMoveListener = (evt: Event) =>
      setMousePosition(evt as unknown as MouseEvent<HTMLElement>)
    element.addEventListener('mousemove', mouseMoveListener)
    if (options.resetOnExit) element.addEventListener('mouseleave', resetMousePosition)

    return () => {
      element.removeEventListener('mousemove', mouseMoveListener)
      if (options.resetOnExit) element.removeEventListener('mouseleave', resetMousePosition)
    }
  }, [ref, options.resetOnExit, setMousePosition])

  return { ref, ...position }
}
