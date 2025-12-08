import { useMemo, useState } from 'react'

import { currencyMask } from '@frontend/common/utils'
import {
  AvatarComponent,
  BadgeComponent,
  ButtonComponent,
  EmptyListComponent,
  Spinner,
} from '@frontend/web/ui'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { FiMoreVertical } from 'react-icons/fi'
import { Link } from 'react-router-dom'

import { useAuth } from '@/modules/auth/presentation/contexts/authentication-context'
import { useCancelConsultation } from '@/modules/consultations/hooks/use-cancel-consultation'
import { useCompleteConsultation } from '@/modules/consultations/hooks/use-complete-consultation'
import { useConsultationCallLink } from '@/modules/consultations/hooks/use-consultation-call-link'
import { useShowPsychologist } from '@/modules/psychologists/hooks/use-show-psychologist'
import { useRequestWithdraw } from '@/modules/wallets/hooks/use-request-withdraw'
import { useWallet } from '@/modules/wallets/hooks/use-wallet'

export function PsychologistAgendaScreen() {
  const { account } = useAuth()
  const psychologistId = account?.type === 'psychologist' ? account.psychologist.id : ''
  const { psychologist, isLoading, isFetching } = useShowPsychologist(psychologistId)
  const { openCallLink, isLoading: isOpeningCall } = useConsultationCallLink()
  const { completeConsultation, isLoading: isCompleting } = useCompleteConsultation()
  const { cancelConsultation, isLoading: isCanceling } = useCancelConsultation()
  const [joiningConsultationId, setJoiningConsultationId] = useState<string | null>(null)
  const [openMenuId, setOpenMenuId] = useState<string | null>(null)
  const [withdrawAmount, setWithdrawAmount] = useState('')
  const { wallet, isLoading: isLoadingWallet } = useWallet()
  const { requestWithdraw, isLoading: isWithdrawing } = useRequestWithdraw()
  const currency = currencyMask()

  const consultations = useMemo(() => psychologist?.consultations ?? [], [psychologist])
  const canJoin = (consultation: (typeof consultations)[number]) => {
    const scheduled = new Date(consultation.scheduledAt).getTime()
    const now = Date.now()
    return now >= scheduled - 30 * 60 * 1000
  }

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
            <div className="flex items-center gap-4">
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

            <div className="flex items-center gap-3">
              <BadgeComponent
                className={
                  consultation.status === 'scheduled'
                    ? 'bg-primary/10 text-primary'
                    : consultation.status === 'completed'
                      ? 'bg-primary/5 text-title'
                      : consultation.status === 'awaiting_payment'
                        ? 'bg-warning/10 text-warning'
                        : 'bg-alert/10 text-alert'
                }
              >
                {consultation.status === 'scheduled'
                  ? 'Agendada'
                  : consultation.status === 'completed'
                    ? 'Concluída'
                    : consultation.status === 'awaiting_payment'
                      ? 'Pagamento pendente'
                      : 'Cancelada'}
              </BadgeComponent>

              {consultation.status === 'scheduled' && (
                <div className="flex flex-col items-end gap-1">
                  <div className="flex items-center gap-2">
                    <ButtonComponent
                      mode="contained"
                      color="primary"
                      className="text-xs"
                      isLoading={isOpeningCall && joiningConsultationId === consultation.id}
                      isDisabled={isOpeningCall || !canJoin(consultation)}
                      title={
                        !canJoin(consultation)
                          ? 'Disponível 30 minutos antes da consulta'
                          : undefined
                      }
                      onClick={async () => {
                        setJoiningConsultationId(consultation.id)
                        try {
                          await openCallLink(consultation.id)
                        } finally {
                          setJoiningConsultationId(null)
                        }
                      }}
                    >
                      Entrar na sessão
                    </ButtonComponent>

                    <div className="relative">
                      <ButtonComponent
                        mode="ghost"
                        color="primary"
                        className="p-1"
                        onClick={() =>
                          setOpenMenuId((current) =>
                            current === consultation.id ? null : consultation.id
                          )
                        }
                      >
                        <FiMoreVertical className="size-4" />
                      </ButtonComponent>

                      {openMenuId === consultation.id && (
                        <div className="absolute right-0 mt-2 w-44 rounded-lg border border-stroke bg-white shadow-lg">
                          <button
                            type="button"
                            className={`block w-full px-3 py-2 text-left text-sm disabled:cursor-not-allowed ${
                              !canJoin(consultation)
                                ? 'bg-stroke text-text-light/70'
                                : 'text-title hover:bg-primary/5'
                            } disabled:text-text-light`}
                            disabled={isCompleting || !canJoin(consultation)}
                            title={
                              !canJoin(consultation)
                                ? 'Disponível 30 minutos antes da consulta'
                                : undefined
                            }
                            onClick={async () => {
                              setOpenMenuId(null)
                              setJoiningConsultationId(consultation.id)
                              try {
                                await completeConsultation({
                                  consultationId: consultation.id,
                                  psychologistId,
                                  userId: consultation.user.id,
                                })
                              } finally {
                                setJoiningConsultationId(null)
                              }
                            }}
                          >
                            Concluir sessão
                          </button>

                          <button
                            type="button"
                            className="block w-full px-3 py-2 text-left text-sm text-title hover:bg-alert/5 disabled:cursor-not-allowed disabled:text-text-light"
                            disabled={isCanceling}
                            onClick={async () => {
                              setOpenMenuId(null)
                              await cancelConsultation({
                                consultationId: consultation.id,
                                psychologistId,
                              })
                            }}
                          >
                            Cancelar
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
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

            <Link
              to="/psicologos/disponibilidade"
              className="text-sm font-semibold text-primary underline-offset-4 hover:underline"
            >
              Ajustar disponibilidade
            </Link>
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

          <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
            <div className="rounded-3xl border border-stroke bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-wide text-text-light">Saldo</span>

                  <h2 className="text-2xl font-semibold text-title">
                    {isLoadingWallet ? '---' : currency.apply(wallet?.balance)}
                  </h2>
                </div>

                <span className="text-sm text-text-light">
                  Atualizado {isFetching ? 'agora' : 'recentemente'}
                </span>
              </div>

              <div className="mt-3 rounded-2xl border border-dashed border-stroke px-4 py-3 text-sm text-text-light">
                Receba pelos atendimentos concluídos e acompanhe suas transferências.
              </div>
            </div>

            <div className="rounded-3xl border border-stroke bg-white p-5 shadow-sm">
              <div className="flex flex-col gap-3">
                <h3 className="text-lg font-semibold text-title">Solicitar saque</h3>

                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    className="w-full rounded-xl border border-stroke px-3 py-2 text-sm focus:border-primary focus:outline-none"
                    placeholder="Valor em reais (ex: 150,00)"
                    value={withdrawAmount}
                    onChange={(e) => {
                      const cents = currency.restore(e.target.value)
                      const masked = cents > 0 ? currency.apply(cents) : ''
                      setWithdrawAmount(masked)
                    }}
                  />

                  <ButtonComponent
                    mode="contained"
                    color="primary"
                    className="text-sm"
                    isDisabled={isWithdrawing || isLoadingWallet}
                    isLoading={isWithdrawing}
                    onClick={async () => {
                      const amount = currency.restore(withdrawAmount)
                      if (amount <= 0) return
                      await requestWithdraw({ amount })
                      setWithdrawAmount('')
                    }}
                  >
                    Solicitar
                  </ButtonComponent>
                </div>

                <span className="text-xs text-text-light">
                  O valor será debitado da sua carteira e processado.
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-2">
          <div className="rounded-3xl border border-stroke bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-title">Últimas transações</h2>

              <span className="text-xs text-text-light">
                {isLoadingWallet ? 'Carregando' : `${wallet?.transactions.length ?? 0} registros`}
              </span>
            </div>

            <div className="mt-4">
              {isLoadingWallet ? (
                <div className="rounded-2xl border border-dashed border-stroke p-4 text-center text-sm text-text-light">
                  Carregando...
                </div>
              ) : (wallet?.transactions?.length ?? 0) === 0 ? (
                <div className="rounded-2xl border border-dashed border-stroke p-4 text-center text-sm text-text-light">
                  Nenhuma transação registrada.
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  {wallet?.transactions.slice(0, 5).map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex items-center justify-between rounded-2xl border border-stroke px-3 py-2 text-sm"
                    >
                      <div className="flex flex-col">
                        <span className="font-semibold text-title">
                          {transaction.type === 'withdraw'
                            ? 'Saque'
                            : transaction.type === 'deposit'
                              ? 'Depósito'
                              : 'Transferência'}
                        </span>

                        <span className="text-xs text-text-light">
                          {format(new Date(transaction.createdAt), "dd/MM 'às' HH:mm", {
                            locale: ptBR,
                          })}
                        </span>
                      </div>

                      <div className="text-right">
                        <span
                          className={`text-sm font-semibold ${
                            transaction.direction === 'in'
                              ? 'text-alert-success'
                              : 'text-alert-error'
                          }`}
                        >
                          {transaction.direction === 'out' ? '-' : '+'}

                          {currency.apply(transaction.amount)}
                        </span>

                        <div className="text-xs text-text-light">
                          {transaction.status === 'pending'
                            ? 'Pendente'
                            : transaction.status === 'completed'
                              ? 'Concluída'
                              : transaction.status === 'failed'
                                ? 'Falhou'
                                : transaction.status}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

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
