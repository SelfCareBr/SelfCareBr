import { addDays, format, getDay, isSameDay, parseISO, startOfToday } from 'date-fns'

import { BadgeComponent, Chip, EmptyListComponent } from '@frontend/web/ui'

import {
  PsychologistAvailabilityModel,
  PsychologistConsultationModel,
} from '../../models/show-psychologist.model'

const weekdayLabel: Record<number, string> = {
  0: 'Dom',
  1: 'Seg',
  2: 'Ter',
  3: 'Qua',
  4: 'Qui',
  5: 'Sex',
  6: 'Sáb',
}

const weekdayMap: Record<string, number> = {
  sunday: 0,
  monday: 1,
  tuesday: 2,
  wednesday: 3,
  thursday: 4,
  friday: 5,
  saturday: 6,
}

type AvailabilityCalendarProps = {
  availabilities: PsychologistAvailabilityModel[]
  consultations: PsychologistConsultationModel[]
}

type DaySlots = {
  date: Date
  slots: {
    time: string
    status: 'available' | 'booked'
    userName?: string
  }[]
}

const createSlotsForNextDays = (
  availabilities: PsychologistAvailabilityModel[],
  consultations: PsychologistConsultationModel[],
  days = 14
): DaySlots[] => {
  const today = startOfToday()
  const results: DaySlots[] = []

  for (let offset = 0; offset < days; offset++) {
    const date = addDays(today, offset)
    const weekDay = getDay(date)

    const availability = availabilities.find((item) => weekdayMap[item.weekDay] === weekDay)
    if (!availability) continue

    const slots = availability.timeSlots.map((time) => {
      const bookedConsultation = consultations.find((consultation) => {
        const scheduledAt = parseISO(consultation.scheduledAt)
        return isSameDay(scheduledAt, date) && format(scheduledAt, 'HH:mm') === time
      })

      return {
        time,
        status: bookedConsultation ? 'booked' : 'available',
        userName: bookedConsultation?.user.name,
      }
    })

    results.push({ date, slots })
  }

  return results
}

export function AvailabilityCalendar({ availabilities, consultations }: AvailabilityCalendarProps) {
  const calendar = createSlotsForNextDays(availabilities, consultations)

  if (!calendar.length)
    return (
      <EmptyListComponent
        title="Nenhuma disponibilidade"
        message="Este psicólogo ainda não definiu horários na agenda."
      />
    )

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {calendar.map((day) => (
        <div
          key={day.date.toISOString()}
          className="flex flex-col gap-3 rounded-2xl border border-stroke bg-white p-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BadgeComponent className="bg-primary/10 text-primary">
                {weekdayLabel[getDay(day.date)]}
              </BadgeComponent>

              <span className="text-sm text-text-light">{format(day.date, 'dd/MM')}</span>
            </div>

            <span className="text-xs uppercase text-text-light">Próximos 14 dias</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {day.slots.map((slot) => (
              <Chip
                key={`${format(day.date, 'yyyy-MM-dd')}-${slot.time}`}
                className={
                  slot.status === 'booked'
                    ? 'bg-alert-warning-shape text-warning'
                    : 'bg-primary/10 text-primary'
                }
              >
                <span className="font-medium">{slot.time}</span>

                {slot.status === 'booked' ? (
                  <span className="text-xs text-text-light">
                    Agendado{slot.userName ? ` · ${slot.userName}` : ''}
                  </span>
                ) : (
                  <span className="text-xs text-primary/80">Disponível</span>
                )}
              </Chip>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
