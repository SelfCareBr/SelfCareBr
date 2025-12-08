import { useCallback, useEffect, useMemo, useState } from 'react'

import { currencyMask, phoneMask } from '@frontend/common/utils'
import {
  AnimatedIcon,
  AvatarComponent,
  BadgeComponent,
  Chip,
  EmptyListComponent,
  GoBackButton,
  Spinner,
} from '@frontend/web/ui'
import {
  addDays,
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  format,
  isBefore,
  isSameDay,
  startOfToday,
} from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { Navigate, useParams } from 'react-router-dom'

import { useAuth } from '@/modules/auth/presentation/contexts/authentication-context'
import { useScheduleConsultation } from '@/modules/consultations/hooks/use-schedule-consultation'
import { useCreatePsychologistReview } from '@/modules/psychologists/hooks/use-create-psychologist-review'
import { useShowPsychologist } from '@/modules/psychologists/hooks/use-show-psychologist'
import { toast } from '@/modules/shared/core/utils/toast.util'

const priceFormatter = currencyMask()

export function PsychologistProfileScreen() {
  const { psychologistId = '' } = useParams()
  const { account } = useAuth()
  const { psychologist, isLoading, isFetching } = useShowPsychologist(psychologistId)
  const { createReview, isLoading: isSubmittingReview } = useCreatePsychologistReview()

  const today = startOfToday()
  const limitDate = endOfMonth(addMonths(today, 1))

  const [selectedDate, setSelectedDate] = useState<Date | undefined>(today)
  const [selectedSlot, setSelectedSlot] = useState<string | undefined>()
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)
  const [reviewRating, setReviewRating] = useState(5)
  const [reviewComment, setReviewComment] = useState('')

  const { scheduleConsultation, isLoading: isScheduling } = useScheduleConsultation()

  const calendarDays = useMemo(
    () =>
      eachDayOfInterval({
        start: today,
        end: limitDate,
      }),
    [limitDate, today]
  )

  const getSlotsForDate = useCallback(
    (date: Date) => {
      if (!psychologist) return { available: [] as string[], booked: [] as string[] }

      const dayOfWeek = format(date, 'EEEE').toLowerCase()
      const availability = psychologist.availabilities.find(
        (item) => item.weekDay.toLowerCase() === dayOfWeek
      )
      if (!availability) return { available: [], booked: [] }

      const bookedSlots = psychologist.consultations
        .filter((consultation) => isSameDay(new Date(consultation.scheduledAt), date))
        .map((consultation) => format(new Date(consultation.scheduledAt), 'HH:mm'))

      const availableSlots = availability.timeSlots.filter((slot) => !bookedSlots.includes(slot))

      return { available: availableSlots, booked: bookedSlots }
    },
    [psychologist]
  )

  const firstAvailableDate = useMemo(() => {
    return calendarDays.find((date) => getSlotsForDate(date).available.length > 0)
  }, [calendarDays, getSlotsForDate])

  useEffect(() => {
    if (firstAvailableDate && (!selectedDate || isBefore(selectedDate, today))) {
      setSelectedDate(firstAvailableDate)
    }
  }, [firstAvailableDate, selectedDate, today])

  useEffect(() => {
    if (!selectedDate) return
    const available = getSlotsForDate(selectedDate).available

    if (available.length === 0) {
      setSelectedSlot(undefined)
      return
    }

    if (!selectedSlot || !available.includes(selectedSlot)) {
      setSelectedSlot(available[0])
    }
  }, [getSlotsForDate, selectedDate, selectedSlot])

  const selectedDateTime = useMemo(() => {
    if (!selectedDate || !selectedSlot) return null
    const [hour, minute] = selectedSlot.split(':').map(Number)
    const dateTime = new Date(selectedDate)
    dateTime.setHours(hour, minute, 0, 0)
    return dateTime
  }, [selectedDate, selectedSlot])

  const visibleDays = useMemo(() => calendarDays, [calendarDays])

  const hasCompletedConsultation = useMemo(() => {
    if (!psychologist || account?.type !== 'user') return false
    return psychologist.consultations.some(
      (c) => c.user.id === account.user.id && c.status === 'completed'
    )
  }, [account, psychologist])

  const sortedReviews = useMemo(
    () =>
      (psychologist?.reviews ?? [])
        .slice()
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [psychologist]
  )

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner aria-label="Carregando perfil" size="lg" />
      </div>
    )
  }

  if (account?.type === 'psychologist') {
    return <Navigate to="/psicologos/minhas-consultas" replace />
  }

  if (!psychologist) {
    return (
      <div className="flex h-full items-center justify-center">
        <EmptyListComponent
          title="Não foi possível carregar"
          message="Tente selecionar outro profissional ou volte mais tarde."
        />
      </div>
    )
  }

  const phone = phoneMask.apply(
    psychologist.phone.length === 13 ? psychologist.phone.slice(2) : psychologist.phone
  )

  const dayLabel = (date: Date) => {
    if (isSameDay(date, today)) return 'Hoje'
    if (isSameDay(date, addDays(today, 1))) return 'Amanhã'
    return format(date, 'EEE', { locale: ptBR })
  }

  const handleConfirmSchedule = async () => {
    if (!psychologist || !selectedDate || !selectedSlot) return
    if (!selectedDateTime || Number.isNaN(selectedDateTime.getTime())) {
      toast.error('Não foi possível ler a data selecionada. Escolha novamente o horário.')
      return
    }

    await scheduleConsultation({
      psychologistId: psychologist.id,
      date: format(selectedDate, 'yyyy-MM-dd'),
      timeSlot: selectedSlot,
      userId: account?.type === 'user' ? account.user.id : undefined,
      timezoneOffsetMinutes: new Date().getTimezoneOffset(),
    })

    setIsConfirmOpen(false)
  }

  const handleSubmitReview = async () => {
    if (!psychologist) return
    await createReview({
      psychologistId: psychologist.id,
      rating: reviewRating,
      comment: reviewComment,
    })
    setReviewComment('')
    setReviewRating(5)
  }

  return (
    <main className="flex h-full flex-1 flex-col overflow-auto pb-8">
      <div className="px-6">
        <div className="mt-4 flex items-center gap-2 text-sm text-text-light">
          <GoBackButton className="text-primary underline-offset-4 hover:underline">
            Voltar
          </GoBackButton>

          <span className="text-text-light">/</span>

          <span className="text-text">{psychologist.name}</span>
        </div>

        <section className="mt-4 rounded-3xl border border-stroke bg-gradient-to-br from-white via-white to-primary/5 p-6 shadow-md">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-5">
              <AvatarComponent
                size="large"
                name={psychologist.name}
                src={psychologist.avatar ?? undefined}
              />

              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-3xl font-semibold text-title">{psychologist.name}</h1>

                  <BadgeComponent className="bg-primary text-white">
                    CRP {psychologist.crp}
                  </BadgeComponent>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-sm text-text-light">
                  <BadgeComponent className="bg-primary/10 text-primary">
                    {priceFormatter.apply(psychologist.pricePerSession)} / sessão
                  </BadgeComponent>

                  <BadgeComponent className="bg-background text-title">
                    <span className="flex items-center gap-1">
                      <span role="img" aria-label="estrela">
                        ⭐
                      </span>

                      {`${psychologist.ratingAverage.toFixed(1)} (${psychologist.ratingCount} ${
                        psychologist.ratingCount === 1 ? 'avaliação' : 'avaliações'
                      })`}
                    </span>
                  </BadgeComponent>
                </div>
              </div>
            </div>

            {isFetching && (
              <div className="flex items-center gap-2 text-sm text-text-light">
                <AnimatedIcon.Ellipses className="size-5 text-primary" />

                <span className="text-xs uppercase tracking-wide">Atualizando perfil</span>
              </div>
            )}
          </div>
        </section>

        <section className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col gap-5 rounded-3xl border border-stroke bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold text-title">Sobre o profissional</h2>

              <div className="flex flex-wrap gap-2">
                {psychologist.specialties.length === 0 ? (
                  <BadgeComponent className="bg-stroke text-text-light">
                    Especialidades não informadas
                  </BadgeComponent>
                ) : (
                  psychologist.specialties.map((specialty) => (
                    <Chip key={specialty} className="bg-primary/10 text-primary">
                      {specialty}
                    </Chip>
                  ))
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-stroke bg-background px-4 py-3">
              <h3 className="text-xs uppercase tracking-wide text-text-light">Biografia</h3>

              <p className="mt-2 text-base leading-relaxed text-text-light">
                {psychologist.bio ??
                  'Este profissional ainda não adicionou uma biografia. Você pode enviar uma mensagem para conhecer mais sobre sua abordagem.'}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="rounded-2xl border border-stroke bg-white p-4">
                <span className="text-xs uppercase tracking-wide text-text-light">Contato</span>

                <div className="mt-1 flex flex-col gap-1 text-sm text-text">
                  <span>{phone}</span>

                  <span>{psychologist.email ?? 'E-mail não informado'}</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-stroke bg-white p-4">
              <div className="flex flex-col gap-1">
                <h3 className="text-lg font-semibold text-title">Avaliações dos pacientes</h3>

                <span className="text-xs text-text-light">
                  Comentários são anônimos e só pacientes com consulta concluída podem avaliar.
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-text-light">
                <BadgeComponent className="bg-primary/10 text-primary">
                  <span className="flex items-center gap-1">
                    <span role="img" aria-label="estrela">
                      ⭐
                    </span>

                    {psychologist.ratingAverage.toFixed(1)}
                  </span>
                </BadgeComponent>

                <span>
                  {`${psychologist.ratingCount} ${
                    psychologist.ratingCount === 1 ? 'avaliação' : 'avaliações'
                  }`}
                </span>
              </div>

              {account?.type === 'user' ? (
                hasCompletedConsultation ? (
                  <div className="mt-4 space-y-3">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs uppercase tracking-wide text-text-light">
                        Sua avaliação
                      </label>

                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, index) => {
                            const value = index + 1
                            const isActive = value <= reviewRating
                            return (
                              <button
                                key={value}
                                type="button"
                                onClick={() => setReviewRating(value)}
                                className={`text-2xl transition ${
                                  isActive ? 'text-primary' : 'text-stroke hover:text-primary/70'
                                }`}
                                aria-label={`${value} estrela${value > 1 ? 's' : ''}`}
                              >
                                ★
                              </button>
                            )
                          })}
                        </div>

                        <span className="text-sm font-semibold text-title">{reviewRating}/5</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xs uppercase tracking-wide text-text-light">
                        Comentário (opcional)
                      </label>

                      <textarea
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        rows={3}
                        className="w-full resize-none rounded-lg border border-stroke px-3 py-2 text-sm text-text focus:border-primary focus:outline-none"
                        placeholder="Compartilhe como foi a sua experiência"
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={handleSubmitReview}
                        disabled={isSubmittingReview}
                        className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                          isSubmittingReview
                            ? 'cursor-not-allowed bg-stroke text-text-light'
                            : 'bg-primary text-white shadow-sm hover:bg-primary/90'
                        }`}
                      >
                        {isSubmittingReview ? 'Enviando...' : 'Enviar avaliação'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 rounded-xl border border-dashed border-stroke p-3 text-sm text-text-light">
                    Conclua ao menos uma consulta com este psicólogo para avaliar.
                  </div>
                )
              ) : (
                <div className="mt-4 rounded-xl border border-dashed border-stroke p-3 text-sm text-text-light">
                  Apenas pacientes podem enviar avaliações.
                </div>
              )}

              <div className="mt-4 space-y-3">
                {sortedReviews.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-stroke p-3 text-sm text-text-light">
                    Nenhum comentário registrado ainda.
                  </div>
                ) : (
                  sortedReviews.map((review) => (
                    <div
                      key={review.id}
                      className="rounded-xl border border-stroke bg-background px-4 py-3"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm font-semibold text-title">
                          <span className="text-base" role="img" aria-label="estrela">
                            ⭐
                          </span>

                          <span>{review.rating.toFixed(1)}</span>
                        </div>

                        <span className="text-xs text-text-light">
                          {format(new Date(review.createdAt), "dd/MM 'às' HH:mm", {
                            locale: ptBR,
                          })}
                        </span>
                      </div>

                      {review.comment && (
                        <p className="mt-2 text-sm text-text-light">{review.comment}</p>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 rounded-3xl border border-stroke bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col">
                <h2 className="text-lg font-semibold text-title">Agendar atendimento</h2>

                <span className="text-xs uppercase tracking-wide text-text-light">
                  Até {format(limitDate, 'dd MMM', { locale: ptBR })}
                </span>
              </div>

              <button
                type="button"
                disabled={!selectedDate || !selectedSlot || isScheduling}
                onClick={() => setIsConfirmOpen(true)}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  selectedDate && selectedSlot && !isScheduling
                    ? 'bg-primary text-white shadow-sm hover:bg-primary/90'
                    : 'cursor-not-allowed bg-stroke text-text-light'
                }`}
              >
                {isScheduling ? 'Agendando...' : 'Confirmar agendamento'}
              </button>
            </div>

            <div className="rounded-2xl border border-stroke bg-background p-4">
              <div className="grid max-h-[520px] grid-cols-1 gap-3 overflow-y-auto pr-3 md:grid-cols-2 xl:grid-cols-1">
                {visibleDays.map((day) => {
                  const isSelected = selectedDate ? isSameDay(selectedDate, day) : false
                  const availableSlots = getSlotsForDate(day).available

                  return (
                    <div
                      key={day.toISOString()}
                      className={`flex h-full flex-col gap-3 rounded-xl border px-4 py-3 transition ${
                        isSelected
                          ? 'border-primary bg-primary/5 shadow-sm'
                          : 'border-stroke bg-white hover:border-primary/40'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedDate(day)}
                        className="flex items-center justify-between text-left"
                      >
                        <div className="flex flex-col">
                          <span className="text-xs uppercase tracking-wide text-text-light">
                            {dayLabel(day)}
                          </span>

                          <span className="text-base font-semibold text-title">
                            {format(day, 'dd MMM', { locale: ptBR })}
                          </span>
                        </div>

                        <BadgeComponent className="bg-primary/10 text-xs text-primary">
                          {`${availableSlots.length} horário${
                            availableSlots.length === 1 ? '' : 's'
                          }`}
                        </BadgeComponent>
                      </button>

                      {availableSlots.length === 0 ? (
                        <span className="text-sm text-text-light">Sem horários disponíveis.</span>
                      ) : (
                        <div className="flex flex-wrap gap-2">
                          {availableSlots
                            .slice()
                            .sort()
                            .map((slot) => {
                              const isSelectedSlot = isSelected && selectedSlot === slot
                              return (
                                <button
                                  type="button"
                                  key={`${day.toISOString()}-${slot}`}
                                  onClick={() => {
                                    setSelectedDate(day)
                                    setSelectedSlot(slot)
                                  }}
                                  className={`rounded-lg border px-3 py-2 text-sm transition ${
                                    isSelectedSlot
                                      ? 'border-primary bg-primary text-white shadow-sm'
                                      : 'border-primary/20 bg-primary/5 text-primary hover:border-primary hover:bg-primary/10'
                                  }`}
                                >
                                  {slot}
                                </button>
                              )
                            })}
                        </div>
                      )}
                    </div>
                  )
                })}

                {visibleDays.length < 4 &&
                  Array.from({ length: 4 - visibleDays.length }).map((_, index) => (
                    <div
                      key={`placeholder-${index}`}
                      className="rounded-xl border border-dashed border-stroke/70 bg-white p-4 text-sm text-text-light"
                    >
                      Sem mais datas disponíveis
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </section>

        {isConfirmOpen && psychologist && selectedDateTime && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-wide text-text-light">
                    Confirmar agendamento
                  </span>

                  <h3 className="text-xl font-semibold text-title">{psychologist.name}</h3>
                </div>

                <button
                  type="button"
                  className="text-sm text-text-light hover:text-title"
                  onClick={() => setIsConfirmOpen(false)}
                  disabled={isScheduling}
                >
                  Fechar
                </button>
              </div>

              <div className="mt-4 space-y-3 text-sm text-text">
                <div className="flex justify-between rounded-xl border border-stroke px-3 py-2">
                  <span className="text-text-light">Data</span>

                  <span className="font-semibold text-title">
                    {format(selectedDateTime, "dd 'de' MMMM, 'às' HH:mm", { locale: ptBR })}
                  </span>
                </div>

                <div className="flex justify-between rounded-xl border border-stroke px-3 py-2">
                  <span className="text-text-light">Valor da sessão</span>

                  <span className="font-semibold text-title">
                    {priceFormatter.apply(psychologist.pricePerSession)}
                  </span>
                </div>

                <div className="flex justify-between rounded-xl border border-stroke px-3 py-2">
                  <span className="text-text-light">Profissional</span>

                  <span className="font-semibold text-title">{psychologist.name}</span>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  className="rounded-xl border border-stroke px-4 py-2 text-sm font-semibold text-text hover:border-primary"
                  onClick={() => setIsConfirmOpen(false)}
                  disabled={isScheduling}
                >
                  Voltar
                </button>

                <button
                  type="button"
                  onClick={handleConfirmSchedule}
                  disabled={isScheduling}
                  className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                    isScheduling
                      ? 'cursor-not-allowed bg-stroke text-text-light'
                      : 'bg-primary text-white shadow-sm hover:bg-primary/90'
                  }`}
                >
                  {isScheduling ? 'Agendando...' : 'Confirmar'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
