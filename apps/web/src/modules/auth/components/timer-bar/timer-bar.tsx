import React from 'react'

import { ButtonComponent, ProgressBar } from '@frontend/web/ui'

import { useCountdown } from '../../hooks/use-countdown'

type TimerBarProps = {
  /** duração em segundos */
  duration: number
  onReset?: () => void
  onComplete?: () => void
}

export function TimerBar({ duration, onReset, onComplete }: TimerBarProps) {
  // converte segundos -> milissegundos
  const durationMs = duration * 1000
  const { remaining, reset } = useCountdown(durationMs, onComplete)

  // converte remaining (ms) para MM:SS
  const totalSec = Math.ceil(remaining / 1000)
  const minutes = Math.floor(totalSec / 60)
  const seconds = totalSec % 60
  const formatted = `${minutes}:${seconds.toString().padStart(2, '0')}`

  // progresso de 1 a 0
  const progress = remaining / durationMs

  return (
    <div className="w-full">
      <ProgressBar progress={progress} />

      <div className="mt-2 text-center text-xl font-semibold">{formatted}</div>

      <div className="mt-4 flex justify-center">
        <ButtonComponent
          mode="transparent"
          color="primary"
          onClick={() => {
            onReset?.()
            reset()
          }}
          isDisabled={remaining > 0}
        >
          Reenviar Código
        </ButtonComponent>
      </div>
    </div>
  )
}
