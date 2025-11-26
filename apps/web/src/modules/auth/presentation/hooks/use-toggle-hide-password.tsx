import { useState } from 'react'

export function useToggleHidePassword() {
  const [isVisible, setIsVisible] = useState<boolean>(false)

  const toggleHidePassword = () => {
    setIsVisible(!isVisible)
  }

  const type = isVisible ? 'text' : 'password'

  return { type, toggleHidePassword }
}
