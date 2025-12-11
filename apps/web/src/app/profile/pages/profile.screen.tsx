import { useMemo, useState } from 'react'

import { cpfMask, phoneMask, currencyMask } from '@frontend/common/utils'
import { AvatarComponent, ButtonComponent, EntityField } from '@frontend/web/ui'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { FiMoreVertical } from 'react-icons/fi'

import type { AccountModel } from '@/modules/auth/models/account.model'
import { useCancelConsultation } from '@/modules/consultations/hooks/use-cancel-consultation'
import { useConsultationCallLink } from '@/modules/consultations/hooks/use-consultation-call-link'
import { CreatedBySectionHeader } from '@/modules/shared/presentation/components/created-by-section-header'
import { useScreenCurrentActionState } from '@/modules/shared/presentation/hooks/use-screen-current-action-state'
import { UpdateAvatarProfileSlideOver } from '@/modules/users/components/update-avatar-profile-slide-over/update-avatar-profile-slide-over'
import { UpdatePasswordSlideOver } from '@/modules/users/components/update-password-slide-over/update-password-slide-over'
import { useLoggedUser } from '@/modules/users/hooks/use-logged-user'
import { UserModel } from '@/modules/users/models/user'
import { useRequestWithdraw } from '@/modules/wallets/hooks/use-request-withdraw'
import { useWallet } from '@/modules/wallets/hooks/use-wallet'

export function ProfileScreen() {
  const { user, isLoading, isFetching } = useLoggedUser()

  const { screenCurrentActionState, dispatchScreenAction } = useScreenCurrentActionState<
    AccountModel,
    'updating-avatar'
  >()
  const [cancelTargetId, setCancelTargetId] = useState<string | null>(null)
  const [joiningConsultationId, setJoiningConsultationId] = useState<string | null>(null)
  const [openMenuId, setOpenMenuId] = useState<string | null>(null)
  const [withdrawAmount, setWithdrawAmount] = useState('')

  const phone = user?.phone?.length === 13 ? user?.phone.slice(2) : user?.phone
  const consultations = user?.consultations ?? []
  const sortedConsultations = consultations
    .slice()
    .sort(
      (first, second) =>
        new Date(second.scheduledAt).getTime() - new Date(first.scheduledAt).getTime()
    )
  const canJoin = (consultation: NonNullable<UserModel['consultations']>[number]) => {
    const scheduled = new Date(consultation.scheduledAt).getTime()
    const now = Date.now()
    return now >= scheduled - 30 * 60 * 1000
  }
  const { cancelConsultation, isLoading: isCanceling } = useCancelConsultation()
  const { openCallLink, isLoading: isOpeningCall } = useConsultationCallLink()
  const { wallet, isLoading: isLoadingWallet } = useWallet()
  const { requestWithdraw, isLoading: isWithdrawing } = useRequestWithdraw()
  const currency = currencyMask()

  return (
    <>
      <main className="flex h-full flex-1 flex-col overflow-auto pb-6">
        <div className="px-6">
          <div className="flex w-full flex-col gap-2 border-b border-b-stroke px-2 py-6">
            <h1 className="text-4xl font-bold">{user?.name ?? 'Perfil'}</h1>

            <CreatedBySectionHeader createdAt={user?.createdAt ?? ''} />
          </div>

          {(() => {
            if (isLoading || isFetching) {
              return (
                <div className="flex h-96 items-center justify-center">
                  <span>Carregando informações do perfil...</span>
                </div>
              )
            }

            if (!user) {
              return (
                <div className="flex h-96 items-center justify-center">
                  <span>Não foi possível recuperar as informações do perfil</span>
                </div>
              )
            }

            return (
              <div className="flex flex-col gap-6 overflow-auto">
                <div className="mt-4 rounded-3xl border border-stroke bg-white p-6 shadow-sm">
                  <h2 className="text-lg font-semibold text-title">Dados do paciente</h2>

                  <div className="mt-4 flex flex-col gap-4">
                    <EntityField label="Foto do usuário">
                      <div className="flex items-center justify-between text-text">
                        <AvatarComponent
                          name={user?.name}
                          src={user?.avatarFile ?? user?.avatar}
                          size="large"
                        />

                        <ButtonComponent
                          color="primary"
                          mode="transparent"
                          className="cursor-pointer hover:text-primary"
                          onClick={() => dispatchScreenAction({ status: 'updating-avatar' })}
                        >
                          Atualizar
                        </ButtonComponent>
                      </div>
                    </EntityField>

                    <div className="flex flex-col gap-4">
                      <EntityField label="Nome do usuário">{user?.name}</EntityField>

                      <EntityField label="CPF">{cpfMask.apply(user?.cpf)}</EntityField>

                      <EntityField label="Telefone">{phoneMask.apply(phone)}</EntityField>

                      <EntityField label="Senha">
                        <div className="flex items-center text-text">
                          <span className="flex-1">********</span>

                          <ButtonComponent
                            color="primary"
                            mode="transparent"
                            className="cursor-pointer hover:text-primary"
                            onClick={() => dispatchScreenAction({ status: 'updating' })}
                          >
                            Atualizar
                          </ButtonComponent>
                        </div>
                      </EntityField>
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl border border-stroke bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col gap-1">
                      <h2 className="text-lg font-semibold text-title">Carteira</h2>

                      <span className="text-xs text-text-light">
                        Saldo e movimentações da sua conta.
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-xs uppercase tracking-wide text-text-light">Saldo</span>

                      <div className="text-2xl font-semibold text-title">
                        {isLoadingWallet ? '---' : currency.apply(wallet?.balance)}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-stroke bg-background p-4">
                    <span className="text-sm font-semibold text-title">Solicitar saque</span>

                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                      <input
                        type="text"
                        className="w-full rounded-xl border border-stroke px-3 py-2 text-sm focus:border-primary focus:outline-none"
                        placeholder="Valor em reais (ex: 100,00)"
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
                      O saque será processado e atualizado na sua carteira.
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="mb-2 text-sm font-semibold text-title">Últimas transações</div>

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
                  <div className="flex flex-col gap-1">
                    <h2 className="text-lg font-semibold text-title">Consultas</h2>

                    <span className="text-xs text-text-light">
                      Histórico e próximas consultas com seus psicólogos.
                    </span>
                  </div>

                  {sortedConsultations.length === 0 ? (
                    <div className="mt-4 rounded-2xl border border-dashed border-stroke p-4 text-center text-sm text-text-light">
                      Nenhuma consulta registrada no momento.
                    </div>
                  ) : (
                    <div className="mt-4 flex flex-col gap-3">
                      {sortedConsultations.map((consultation) => (
                        <div
                          key={consultation.id}
                          className="flex items-center justify-between rounded-2xl border border-stroke px-4 py-3 text-sm"
                        >
                          <div className="flex items-center gap-3">
                            <AvatarComponent
                              size="medium"
                              name={consultation.psychologist.name}
                              src={consultation.psychologist.avatar ?? undefined}
                            />

                            <div className="flex flex-col">
                              <span className="font-semibold text-title">
                                {consultation.psychologist.name}
                              </span>

                              <span className="text-xs text-text-light">
                                {format(new Date(consultation.scheduledAt), "dd/MM 'às' HH:mm", {
                                  locale: ptBR,
                                })}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <span
                              className={`rounded-full border px-3 py-1 text-xs font-semibold  ${
                                consultation.status === 'scheduled'
                                  ? 'text-alert'
                                  : consultation.status === 'completed'
                                    ? 'text-alert-success'
                                    : consultation.status === 'awaiting_payment'
                                      ? 'text-primary'
                                      : 'text-alert-error'
                              }`}
                            >
                              {consultation.status === 'scheduled'
                                ? 'Agendada'
                                : consultation.status === 'completed'
                                  ? 'Concluída'
                                  : consultation.status === 'awaiting_payment'
                                    ? 'Pagamento pendente'
                                    : 'Cancelada'}
                            </span>

                            {consultation.status === 'scheduled' && (
                              <div className="flex flex-col items-end gap-1">
                                <div className="flex items-center gap-2">
                                  <ButtonComponent
                                    type="button"
                                    mode="contained"
                                    color="primary"
                                    className="text-xs"
                                    isDisabled={
                                      !canJoin(consultation) ||
                                      isCanceling ||
                                      (isOpeningCall && joiningConsultationId === consultation.id)
                                    }
                                    isLoading={
                                      isOpeningCall && joiningConsultationId === consultation.id
                                    }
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
                                      <div className="absolute right-0 mt-2 w-40 rounded-lg border border-stroke bg-white shadow-lg">
                                        <button
                                          type="button"
                                          className="block w-full px-3 py-2 text-left text-sm text-title hover:bg-alert/5 disabled:cursor-not-allowed disabled:text-text-light"
                                          disabled={isCanceling}
                                          onClick={() => {
                                            setOpenMenuId(null)
                                            setCancelTargetId(consultation.id)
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
                  )}
                </div>
              </div>
            )
          })()}
        </div>
      </main>

      <UpdateAvatarProfileSlideOver
        isOpen={screenCurrentActionState.status === 'updating-avatar'}
        onClose={() => dispatchScreenAction({ status: 'idle' })}
      />

      <UpdatePasswordSlideOver
        isOpen={screenCurrentActionState.status === 'updating'}
        onClose={() => dispatchScreenAction({ status: 'idle' })}
      />

      {cancelTargetId && user && (
        <CancelConsultationDialog
          isOpen={Boolean(cancelTargetId)}
          onClose={() => setCancelTargetId(null)}
          onConfirm={async () => {
            await cancelConsultation({
              consultationId: cancelTargetId,
              userId: user.id,
            })
            setCancelTargetId(null)
          }}
          isLoading={isCanceling}
          consultation={consultations.find((c) => c.id === cancelTargetId) ?? null}
        />
      )}
    </>
  )
}

type CancelDialogProps = {
  isOpen: boolean
  isLoading: boolean
  onClose: () => void
  onConfirm: () => Promise<void>
  consultation: NonNullable<UserModel['consultations']>[number] | null
}

function CancelConsultationDialog({
  isOpen,
  onClose,
  onConfirm,
  isLoading,
  consultation,
}: CancelDialogProps) {
  const dateLabel = useMemo(() => {
    if (!consultation) return ''
    return format(new Date(consultation.scheduledAt), "dd 'de' MMMM, 'às' HH:mm", {
      locale: ptBR,
    })
  }, [consultation])

  if (!isOpen || !consultation) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col">
            <span className="text-xs uppercase tracking-wide text-text-light">
              Cancelar consulta
            </span>

            <h3 className="text-xl font-semibold text-title">{consultation.psychologist.name}</h3>
          </div>

          <button
            type="button"
            className="text-sm text-text-light hover:text-title"
            onClick={onClose}
            disabled={isLoading}
          >
            Fechar
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm text-text">
          <div className="flex justify-between rounded-xl border border-stroke px-3 py-2">
            <span className="text-text-light">Data</span>

            <span className="font-semibold text-title">{dateLabel}</span>
          </div>

          <div className="flex justify-between rounded-xl border border-stroke px-3 py-2">
            <span className="text-text-light">Status atual</span>

            <span className="font-semibold text-title">Agendada</span>
          </div>

          <p className="rounded-xl bg-alert/5 px-3 py-2 text-xs text-alert">
            Ao confirmar, a consulta será cancelada e o horário ficará disponível novamente.
          </p>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            className="rounded-xl border border-stroke px-4 py-2 text-sm font-semibold text-text hover:border-primary"
            onClick={onClose}
            disabled={isLoading}
          >
            Voltar
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              isLoading
                ? 'cursor-not-allowed bg-stroke text-text-light'
                : 'bg-primary text-white shadow-sm hover:bg-primary/90'
            }`}
          >
            {isLoading ? 'Cancelando...' : 'Confirmar cancelamento'}
          </button>
        </div>
      </div>
    </div>
  )
}
