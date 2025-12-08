import { useMemo, useState } from 'react'

import { currencyMask, phoneMask } from '@frontend/common/utils'
import {
  AvatarComponent,
  BadgeComponent,
  ButtonComponent,
  Chip,
  EmptyListComponent,
  EntityField,
  Spinner,
} from '@frontend/web/ui'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'

import { UpdatePsychologistAvatarSlideOver } from '@/modules/psychologists/components/update-psychologist-avatar-slide-over/update-psychologist-avatar-slide-over'
import { UpdatePsychologistPasswordSlideOver } from '@/modules/psychologists/components/update-psychologist-password-slide-over/update-psychologist-password-slide-over'
import { UpdatePsychologistProfileSlideOver } from '@/modules/psychologists/components/update-psychologist-profile-slide-over/update-psychologist-profile-slide-over'
import { useLoggedPsychologist } from '@/modules/psychologists/hooks/use-logged-psychologist'
import { CreatedBySectionHeader } from '@/modules/shared/presentation/components/created-by-section-header'

const priceFormatter = currencyMask()

export function PsychologistAccountProfileScreen() {
  const { psychologist, isLoading, isFetching } = useLoggedPsychologist()
  const [currentAction, setCurrentAction] = useState<'profile' | 'avatar' | 'password' | null>(null)

  const phone = useMemo(() => {
    if (!psychologist?.phone) return ''
    const parsedPhone =
      psychologist.phone.length === 13 ? psychologist.phone.slice(2) : psychologist.phone
    return phoneMask.apply(parsedPhone)
  }, [psychologist?.phone])

  const sortedReviews = useMemo(
    () =>
      (psychologist?.reviews ?? [])
        .slice()
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [psychologist?.reviews]
  )

  if (isLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner aria-label="Carregando perfil" size="lg" />
      </div>
    )
  }

  if (!psychologist) {
    return (
      <div className="flex h-full items-center justify-center">
        <EmptyListComponent
          title="Perfil não encontrado"
          message="Faça login novamente ou tente mais tarde."
        />
      </div>
    )
  }

  return (
    <main className="flex h-full flex-1 flex-col overflow-auto pb-8">
      <div className="px-6">
        <div className="flex flex-col gap-4 border-b border-b-stroke px-2 py-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <AvatarComponent
                size="large"
                name={psychologist.name}
                src={psychologist.avatar ?? undefined}
              />

              <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-bold text-title">{psychologist.name}</h1>

                <div className="flex flex-wrap items-center gap-2 text-sm text-text-light">
                  <BadgeComponent className="bg-primary/10 text-primary">
                    CRP {psychologist.crp}
                  </BadgeComponent>

                  <BadgeComponent className="bg-background text-title">
                    {priceFormatter.apply(psychologist.pricePerSession)} / sessão
                  </BadgeComponent>

                  <BadgeComponent className="bg-primary text-white">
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

            <div className="flex flex-wrap gap-2">
              <ButtonComponent
                mode="outlined"
                color="primary"
                onClick={() => setCurrentAction('password')}
              >
                Atualizar senha
              </ButtonComponent>

              <ButtonComponent
                mode="contained"
                color="primary"
                onClick={() => setCurrentAction('profile')}
              >
                Editar informações
              </ButtonComponent>
            </div>
          </div>

          <CreatedBySectionHeader createdAt={psychologist.createdAt} />

          {isFetching && (
            <span className="text-xs uppercase tracking-wide text-text-light">
              Atualizando perfil...
            </span>
          )}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-stroke bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-title">Dados profissionais</h2>
            </div>

            <div className="mt-4 flex flex-col gap-4">
              <EntityField label="Foto de perfil">
                <div className="flex items-center justify-between text-text">
                  <AvatarComponent
                    name={psychologist.name}
                    src={psychologist.avatar ?? undefined}
                    size="large"
                  />

                  <ButtonComponent
                    color="primary"
                    mode="transparent"
                    className="cursor-pointer hover:text-primary"
                    onClick={() => setCurrentAction('avatar')}
                  >
                    Atualizar
                  </ButtonComponent>
                </div>
              </EntityField>

              <EntityField label="Nome completo">{psychologist.name}</EntityField>

              <EntityField label="CRP">{psychologist.crp}</EntityField>

              <EntityField label="Telefone">{phone}</EntityField>

              <EntityField label="E-mail">
                {psychologist.email ?? 'E-mail não informado'}
              </EntityField>

              <EntityField label="Valor por sessão">
                {priceFormatter.apply(psychologist.pricePerSession)}
              </EntityField>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="rounded-3xl border border-stroke bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-1">
                <h2 className="text-lg font-semibold text-title">Especialidades</h2>

                <span className="text-xs text-text-light">
                  Destaque sua área de atuação para os pacientes.
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {psychologist.specialties.length === 0 ? (
                  <BadgeComponent className="bg-stroke text-text-light">
                    Nenhuma especialidade informada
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

            <div className="rounded-3xl border border-stroke bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-title">Biografia</h2>

              <p className="mt-3 text-sm leading-relaxed text-text-light">
                {psychologist.bio ??
                  'Adicione uma breve descrição sobre sua formação, abordagens e experiência para que os pacientes conheçam seu trabalho.'}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-stroke bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-1">
            <h2 className="text-lg font-semibold text-title">Avaliações de pacientes</h2>

            <span className="text-xs text-text-light">
              Apenas consultas concluídas podem gerar avaliações.
            </span>
          </div>

          {sortedReviews.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-stroke p-4 text-center text-sm text-text-light">
              Nenhuma avaliação registrada até o momento.
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              {sortedReviews.map((review) => (
                <div
                  key={review.id}
                  className="rounded-xl border border-stroke bg-background px-4 py-3 text-sm"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-semibold text-title">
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

                  {review.comment && <p className="mt-2 text-text-light">{review.comment}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <UpdatePsychologistProfileSlideOver
        isOpen={currentAction === 'profile'}
        onClose={() => setCurrentAction(null)}
      />

      <UpdatePsychologistAvatarSlideOver
        isOpen={currentAction === 'avatar'}
        onClose={() => setCurrentAction(null)}
      />

      <UpdatePsychologistPasswordSlideOver
        isOpen={currentAction === 'password'}
        onClose={() => setCurrentAction(null)}
      />
    </main>
  )
}
