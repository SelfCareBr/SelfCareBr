import { useMemo } from 'react'

import { AvatarComponent, BadgeComponent, EmptyListComponent, Spinner } from '@frontend/web/ui'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

import { useAuth } from '@/modules/auth/presentation/contexts/authentication-context'
import { useShowPsychologist } from '@/modules/psychologists/hooks/use-show-psychologist'

export function PsychologistAgendaScreen() {
  const { account } = useAuth()
  const psychologistId = account?.type === 'psychologist' ? account.psychologist.id : ''
  const { psychologist, isLoading, isFetching } = useShowPsychologist(psychologistId)

  const consultations = useMemo(() => psychologist?.consultations ?? [], [psychologist])

  const sortedConsultations = useMemo(
    () =>
      consultations
        .slice()
        .sort(
          (first, second) =>
            new Date(first.scheduledAt).getTime() - new Date(second.scheduledAt).getTime()
        ),
    [consultations]
  )

  const today = new Date()
  const upcoming = sortedConsultations.filter(
    (consultation) => new Date(consultation.scheduledAt).getTime() >= today.getTime()
  )
  const past = sortedConsultations.filter(
    (consultation) => new Date(consultation.scheduledAt).getTime() < today.getTime()
  )

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner aria-label="Carregando agenda" size="lg" />
      </div>
    )
  }

  if (!psychologist) {
    return (
      <div className="flex h-full items-center justify-center">
        <EmptyListComponent
          title="Não foi possível carregar sua agenda"
          message="Tente novamente mais tarde."
        />
      </div>
    )
  }

  const renderList = (list: typeof consultations, emptyMessage: string) => {
    if (list.length === 0) {
      return (
        <div className="rounded-2xl border border-dashed border-stroke p-4 text-center text-sm text-text-light">
          {emptyMessage}
        </div>
      )
    }

    return (
      <div className="flex flex-col gap-3">
        {list.map((consultation) => (
          <div
            key={consultation.id}
            className="flex items-center justify-between rounded-2xl border border-stroke px-4 py-3 text-sm"
          >
            <div className="flex items-center gap-3">
              <AvatarComponent
                size="medium"
                name={consultation.user.name}
                src={consultation.user.avatar ?? undefined}
              />

              <div className="flex flex-col">
                <span className="font-semibold text-title">{consultation.user.name}</span>

                <span className="text-xs text-text-light">
                  {format(new Date(consultation.scheduledAt), "dd/MM 'às' HH:mm", {
                    locale: ptBR,
                  })}
                </span>
              </div>
            </div>

            <BadgeComponent
              className={
                consultation.status === 'scheduled'
                  ? 'bg-primary/10 text-primary'
                  : consultation.status === 'completed'
                    ? 'bg-primary/5 text-title'
                    : 'bg-alert/10 text-alert'
              }
            >
              {consultation.status === 'scheduled'
                ? 'Agendada'
                : consultation.status === 'completed'
                  ? 'Concluída'
                  : 'Cancelada'}
            </BadgeComponent>
          </div>
        ))}
      </div>
    )
  }

  return (
    <main className="flex h-full flex-1 flex-col overflow-auto pb-8">
      <div className="px-6">
        <section className="mt-4 rounded-3xl border border-stroke bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col">
              <h1 className="text-3xl font-semibold text-title">Minhas consultas</h1>

              <span className="text-sm text-text-light">
                Gerencie os atendimentos agendados com seus pacientes.
              </span>
            </div>

            {isFetching && (
              <div className="flex items-center gap-2 text-sm text-text-light">
                <span className="size-2 animate-pulse rounded-full bg-primary" />
                Atualizando
              </div>
            )}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="rounded-2xl border border-stroke bg-background px-4 py-3">
              <span className="text-xs uppercase tracking-wide text-text-light">Agendadas</span>

              <div className="text-2xl font-semibold text-title">{upcoming.length}</div>
            </div>

            <div className="rounded-2xl border border-stroke bg-background px-4 py-3">
              <span className="text-xs uppercase tracking-wide text-text-light">Concluídas</span>

              <div className="text-2xl font-semibold text-title">
                {consultations.filter((c) => c.status === 'completed').length}
              </div>
            </div>

            <div className="rounded-2xl border border-stroke bg-background px-4 py-3">
              <span className="text-xs uppercase tracking-wide text-text-light">Canceladas</span>

              <div className="text-2xl font-semibold text-title">
                {consultations.filter((c) => c.status === 'canceled').length}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-2">
          <div className="rounded-3xl border border-stroke bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-title">Próximas consultas</h2>

              <span className="text-xs text-text-light">{upcoming.length} agendadas</span>
            </div>

            <div className="mt-4">{renderList(upcoming, 'Nenhuma consulta agendada.')}</div>
          </div>

          <div className="rounded-3xl border border-stroke bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-title">Histórico</h2>

              <span className="text-xs text-text-light">{past.length} consultas</span>
            </div>

            <div className="mt-4">{renderList(past, 'Nenhuma consulta anterior registrada.')}</div>
          </div>
        </section>
      </div>
    </main>
  )
}
