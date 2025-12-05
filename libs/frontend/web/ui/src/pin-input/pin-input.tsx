import React, { useRef, ChangeEvent, KeyboardEvent } from 'react'

interface PinInputProps {
  length?: number
  value?: string
  onChange: (pin: string, isComplete: boolean) => void
}

export const PinInput: React.FC<PinInputProps> = ({ length = 4, onChange, value }) => {
  const values = value?.split('') ?? ['']
  const inputsRef = useRef<Array<HTMLInputElement | null>>([])

  const handleChange = (value: string, index: number) => {
    const newValues = [...values]
    newValues[index] = value

    if (value && index < length - 1) {
      inputsRef.current[index + 1]?.focus()
    }

    const pin = newValues.join('')
    const isComplete = newValues.every((v) => v !== '')
    onChange(pin, isComplete)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !values[index] && index > 0) {
      inputsRef.current[index - 1]?.focus()
    }
  }

  return (
    <div className="flex flex-row items-center space-x-6">
      {Array(length)
        .fill('')
        .map((_value, index) => (
          <input
            key={index}
            type="text"
            maxLength={1}
            value={values[index] ?? ''}
            ref={(el) => {
              inputsRef.current[index] = el ?? null
            }}
            onChange={(e: ChangeEvent<HTMLInputElement>) => handleChange(e.target.value, index)}
            onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => handleKeyDown(e, index)}
            className="size-10 border-b border-stroke text-center focus:outline-none"
            placeholder="0"
          />
        ))}
    </div>
  )
}

export default PinInput
