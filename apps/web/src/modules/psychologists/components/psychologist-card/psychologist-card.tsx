import { currencyMask } from '@frontend/common/utils'
import { AvatarComponent, BadgeComponent, Chip, Check, Rating } from '@frontend/web/ui'

import { PsychologistModel } from '../../models/psychologist.model'

type PsychologistCardProps = {
  psychologist: PsychologistModel
  onOpen: (psychologist: PsychologistModel) => void
  isActive?: boolean
  priceLevel?: 1 | 2 | 3 | 4 | 5
}

const priceFormatter = currencyMask()

const formatSince = (value: string) => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'agora mesmo'

  return new Intl.DateTimeFormat('pt-BR', { month: 'short', year: 'numeric' }).format(date)
}

export function PsychologistCard({
  psychologist,
  onOpen,
  isActive,
  priceLevel = 3,
}: PsychologistCardProps) {
  const {
    name,
    avatar,
    crp,
    bio,
    pricePerSession,
    specialties,
    createdAt,
    ratingAverage,
    ratingCount,
  } = psychologist

  const specialtiesPreview = specialties.slice(0, 3)
  const remainingSpecialties = specialties.length - specialtiesPreview.length

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onOpen(psychologist)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') onOpen(psychologist)
      }}
      className={`relative flex h-full cursor-pointer flex-col gap-4 rounded-2xl border border-stroke bg-white p-5 shadow-sm transition duration-200 ease-in-out hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary/40 ${
        isActive ? 'border-primary shadow-xl ring-1 ring-primary/10' : ''
      }`}
    >
      {isActive && (
        <BadgeComponent className="absolute right-4 top-4 bg-primary text-white">
          <Check className="size-4" />
          Selecionado
        </BadgeComponent>
      )}

      <div className="flex gap-4">
        <AvatarComponent size="large" name={name} src={avatar ?? undefined} />

        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-xl font-semibold text-title">{name}</h3>

            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
              CRP {crp}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-text-light">
            {bio ?? 'Profissional disponível para novas consultas e acompanhamento contínuo.'}
          </p>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            <BadgeComponent className="bg-primary/10 text-primary">
              {priceFormatter.apply(pricePerSession)} / sessão
            </BadgeComponent>

            <div className="flex items-center gap-2 text-xs text-text-light">
              <span className="text-base" role="img" aria-label="estrela">
                ⭐
              </span>

              <span>
                {ratingCount > 0 ? ratingAverage.toFixed(1) : 'Sem avaliações'}

                {ratingCount > 0 && ` (${ratingCount})`}
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs text-text-light">
              <Rating priceLevel={priceLevel} />

              <span>Faixa de preço</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {specialtiesPreview.map((specialty) => (
          <Chip key={specialty} className="bg-stroke text-sm text-title">
            {specialty}
          </Chip>
        ))}

        {remainingSpecialties > 0 && (
          <Chip className="bg-primary/5 text-sm text-primary">
            +{remainingSpecialties} especialidade(s)
          </Chip>
        )}
      </div>

      <div className="mt-auto flex items-center justify-between pt-2">
        <span className="text-sm text-text-light">
          Na plataforma desde {formatSince(createdAt)}
        </span>
      </div>
    </article>
  )
}
