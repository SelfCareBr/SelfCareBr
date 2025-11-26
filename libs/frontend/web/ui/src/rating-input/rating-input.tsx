type RatingProps = {
  value?: number
  onChange?: (value: number) => void
  max?: number
  symbol?: string
  disabled?: boolean
  errorMessageRequired?: string | null
}

export function RatingInput({
  value = 0,
  onChange,
  max = 5,
  symbol = '$',
  disabled = false,
}: RatingProps) {
  const handleClick = (rating: number) => {
    if (disabled) return
    onChange?.(rating)
  }

  return (
    <div className="flex gap-2">
      {Array.from({ length: max }).map((_, i) => {
        const rating = i + 1
        const isActive = rating <= value

        return (
          <button
            key={rating}
            type="button"
            disabled={disabled}
            onClick={() => handleClick(rating)}
            className={[
              'w-12 h-12 rounded-lg text-xl font-bold transition-all',
              'focus:outline-none',
              isActive ? 'bg-primary text-white border' : 'border bg-primary/10',
            ].join(' ')}
          >
            {symbol}
          </button>
        )
      })}
    </div>
  )
}
