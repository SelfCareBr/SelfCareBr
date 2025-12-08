import { useEffect, useMemo, useState } from 'react'

import { BadgeComponent, ButtonComponent, EmptyListComponent } from '@frontend/web/ui'
import { Navigate } from 'react-router-dom'

import { useAuth } from '@/modules/auth/presentation/contexts/authentication-context'
import { useShowPsychologist } from '@/modules/psychologists/hooks/use-show-psychologist'
import { useUpdateAvailabilities } from '@/modules/psychologists/hooks/use-update-availabilities'

type EditableAvailability = {
  weekDay: string
  timeSlots: string[]
}

const weekDaysOrder = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
] as const

const weekDayLabels: Record<(typeof weekDaysOrder)[number], string> = {
  monday: 'Segunda',
  tuesday: 'Terça',
  wednesday: 'Quarta',
  thursday: 'Quinta',
  friday: 'Sexta',
  saturday: 'Sábado',
  sunday: 'Domingo',
}

const defaultSlots = Array.from(
  { length: 24 },
  (_, hour) => `${String(hour).padStart(2, '0')}:00`
) as const

export function PsychologistAvailabilityScreen() {
  const { account } = useAuth()
  const psychologistId = account?.type === 'psychologist' ? account.psychologist.id : ''
  const { psychologist, isLoading } = useShowPsychologist(psychologistId)
  const { updateAvailabilities, isLoading: isSaving } = useUpdateAvailabilities()

  const initialState = useMemo<EditableAvailability[]>(() => {
    const existing = psychologist?.availabilities ?? []
    return weekDaysOrder.map((day) => {
      const found = existing.find((item) => item.weekDay.toLowerCase() === day)
      return {
        weekDay: day,
        timeSlots: found ? found.timeSlots : [],
      }
    })
  }, [psychologist?.availabilities])

  const [entries, setEntries] = useState<EditableAvailability[]>(initialState)

  useEffect(() => {
    setEntries(initialState)
  }, [initialState])

  const handleToggleSlot = (weekDay: string, slot: string) => {
    setEntries((prev) =>
      prev.map((item) =>
        item.weekDay === weekDay
          ? {
              ...item,
              timeSlots: item.timeSlots.includes(slot)
                ? item.timeSlots.filter((s) => s !== slot)
                : [...item.timeSlots, slot].sort(),
            }
          : item
      )
    )
  }

  const handleSave = async () => {
    const payload = entries
      .map((item) => ({
        weekDay: item.weekDay,
        timeSlots: item.timeSlots,
      }))
      .filter((item) => item.timeSlots.length > 0)

    await updateAvailabilities({
      psychologistId,
      availabilities: payload,
    })
  }

  if (account?.type !== 'psychologist') {
    return <Navigate to="/" replace />
  }

  if (isLoading && !psychologist) {
    return (
      <div className="flex h-full items-center justify-center">
        <EmptyListComponent title="Carregando" message="Buscando suas disponibilidades..." />
      </div>
    )
  }

  return (
    <main className="flex h-full flex-1 flex-col overflow-auto pb-8">
      <div className="px-6">
        <section className="mt-4 rounded-3xl border border-stroke bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col">
              <h1 className="text-3xl font-semibold text-title">Disponibilidade</h1>

              <span className="text-sm text-text-light">
                Defina horários disponíveis para agendamento em cada dia da semana.
              </span>
            </div>

            <BadgeComponent className="bg-primary/10 text-primary">
              {psychologist?.name ?? 'Psicólogo'}
            </BadgeComponent>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {entries.map((availability) => (
              <div
                key={availability.weekDay}
                className="rounded-2xl border border-stroke bg-background p-4 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-title">
                    {weekDayLabels[availability.weekDay as (typeof weekDaysOrder)[number]]}
                  </h3>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {defaultSlots.map((slot) => {
                    const isSelected = availability.timeSlots.includes(slot)
                    return (
                      <button
                        key={slot}
                        type="button"
                        className={`min-w-[84px] rounded-lg border px-3 py-2 text-sm transition ${
                          isSelected
                            ? 'border-primary bg-primary/10 text-primary'
                            : 'border-stroke bg-white text-text'
                        }`}
                        onClick={() => handleToggleSlot(availability.weekDay, slot)}
                      >
                        {slot}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-end">
            <ButtonComponent
              mode="contained"
              color="primary"
              className="text-sm"
              isLoading={isSaving}
              onClick={handleSave}
            >
              Salvar disponibilidade
            </ButtonComponent>
          </div>
        </section>
      </div>
    </main>
  )
}
