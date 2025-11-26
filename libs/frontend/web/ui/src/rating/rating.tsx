export type PrinceIndicatorProps = {
  priceLevel: 1 | 2 | 3 | 4 | 5
}

export function Rating({ priceLevel }: PrinceIndicatorProps) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((level) => (
        <span
          key={level}
          className={`
            ${level <= priceLevel ? 'text-primary' : 'text-primary/30'}
            font-bold
          `}
        >
          $
        </span>
      ))}
    </div>
  )
}
