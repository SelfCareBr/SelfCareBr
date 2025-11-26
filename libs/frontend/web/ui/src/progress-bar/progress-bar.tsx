import React from 'react'

import { twMerge } from 'tailwind-merge'

type ProgressBarProps = {
  progress: number
}

export function ProgressBar({ progress }: ProgressBarProps) {
  const pct = Math.max(0, Math.min(1, progress)) * 100

  return (
    <div className="h-2 w-full overflow-hidden rounded bg-light-gray/50">
      <div
        className={twMerge('bg-primary h-full transition-[width] duration-100 ease-linear')}
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}
