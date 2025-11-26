import { useState } from 'react'

export function useToggleMultipleHidePassword() {
  const [whoOnClicked, setWhoOnClicked] = useState<string[]>([])

  const toggleHidePassword = (label: string) => {
    const isPassword = hasLabelType(label) === 'password'
    let labels: string[] = []

    if (!isPassword) {
      labels = whoOnClicked.filter((labelInternal) => labelInternal !== label)
    } else {
      labels = [...whoOnClicked, label]
    }

    setWhoOnClicked(labels)
  }

  const hasLabelType = (label: string) => (whoOnClicked.includes(label) ? 'text' : 'password')

  return { hasLabelType, toggleHidePassword }
}
