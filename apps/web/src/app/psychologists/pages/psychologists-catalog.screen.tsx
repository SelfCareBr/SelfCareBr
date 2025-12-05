import { useMemo, useState } from 'react'

import { compareStrings } from '@frontend/common/utils'
import { AnimatedIcon, BadgeComponent, ButtonComponent, EmptyListComponent } from '@frontend/web/ui'
import { Navigate, useNavigate } from 'react-router-dom'

import { useAuth } from '@/modules/auth/presentation/contexts/authentication-context'
import { CatalogFilters } from '@/modules/psychologists/components/catalog-filters/catalog-filters'
import { PsychologistCard } from '@/modules/psychologists/components/psychologist-card/psychologist-card'
import { useListPsychologists } from '@/modules/psychologists/hooks/use-list-psychologists'
import { PsychologistModel } from '@/modules/psychologists/models/psychologist.model'
import { useSearchBar } from '@/modules/shared/presentation/contexts/search-bar.context'

type SortValue = 'relevance' | 'price-asc' | 'price-desc' | 'recent'

type SortOption = {
  value: SortValue
  label: string
}

const catalogSortOptions: SortOption[] = [
  { value: 'relevance', label: 'Mais relevantes' },
  { value: 'price-asc', label: 'Menor preço' },
  { value: 'price-desc', label: 'Maior preço' },
  { value: 'recent', label: 'Mais recentes' },
]

const sortPsychologists = (list: PsychologistModel[] = [], sortBy: SortValue) => {
  const sortedList = [...list]

  return sortedList.sort((first, second) => {
    if (sortBy === 'price-asc') return first.pricePerSession - second.pricePerSession
    if (sortBy === 'price-desc') return second.pricePerSession - first.pricePerSession
    if (sortBy === 'recent')
      return new Date(second.createdAt).getTime() - new Date(first.createdAt).getTime()

    return first.name.localeCompare(second.name)
  })
}

export function PsychologistsCatalogScreen() {
  const navigate = useNavigate()
  const { account } = useAuth()
  const { psychologists, isLoading, isFetching } = useListPsychologists()
  const { search, clear } = useSearchBar()

  const [sortBy, setSortBy] = useState<SortValue>('relevance')
  const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([])

  const availableSpecialties = useMemo(() => {
    const specialties = new Set<string>()

    psychologists?.forEach(({ specialties: psychologistSpecialties }) => {
      psychologistSpecialties.forEach((specialty) => specialties.add(specialty))
    })

    return Array.from(specialties).sort((a, b) => a.localeCompare(b))
  }, [psychologists])

  const filteredPsychologists = useMemo(() => {
    const filtered = psychologists
      ?.filter((psychologist) =>
        compareStrings(
          `${psychologist.name} ${psychologist.bio ?? ''} ${psychologist.crp} ${psychologist.specialties.join(' ')}`,
          search
        )
      )
      ?.filter((psychologist) =>
        selectedSpecialties.length === 0
          ? true
          : selectedSpecialties.every((specialty) => psychologist.specialties.includes(specialty))
      )

    return sortPsychologists(filtered, sortBy)
  }, [psychologists, search, selectedSpecialties, sortBy])

  const priceScale = useMemo(() => {
    if (!filteredPsychologists?.length) return { min: 0, max: 0 }

    const prices = filteredPsychologists.map((psychologist) => psychologist.pricePerSession)
    return {
      min: Math.min(...prices),
      max: Math.max(...prices),
    }
  }, [filteredPsychologists])

  const getPriceLevel = (price: number): 1 | 2 | 3 | 4 | 5 => {
    const { min, max } = priceScale
    if (min === 0 && max === 0) return 3
    if (min === max) return 3

    const ratio = (price - min) / (max - min)
    const level = Math.ceil(ratio * 5)
    const boundedLevel = Math.min(5, Math.max(1, level))

    return boundedLevel as 1 | 2 | 3 | 4 | 5
  }

  const toggleSpecialty = (specialty: string) =>
    setSelectedSpecialties((previous) =>
      previous.includes(specialty)
        ? previous.filter((selected) => selected !== specialty)
        : [...previous, specialty]
    )

  const clearFilters = () => {
    setSelectedSpecialties([])
    clear()
  }

  const handleOpenPsychologist = (psychologist: PsychologistModel) =>
    navigate(`/psicologos/${psychologist.id}`)

  if (account?.type === 'psychologist') {
    return <Navigate to="/psicologos/minhas-consultas" replace />
  }

  return (
    <main className="flex h-full flex-1 flex-col overflow-auto pb-6">
      <div className="px-6">
        <section className="mt-4 rounded-3xl border border-stroke bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <h1 className="font-serif text-4xl text-title">Psicólogos</h1>

              <BadgeComponent className="bg-primary/10 text-primary">
                {psychologists.length} ativos
              </BadgeComponent>
            </div>

            {isFetching && (
              <div className="flex items-center gap-2 text-sm text-text-light">
                <AnimatedIcon.Ellipses className="size-5 text-primary" />

                <span className="text-xs uppercase tracking-wide">Atualizando lista</span>
              </div>
            )}
          </div>
        </section>

        <div className="mt-6 flex flex-col gap-4 pb-6">
          <CatalogFilters
            availableSpecialties={availableSpecialties}
            selectedSpecialties={selectedSpecialties}
            onToggleSpecialty={toggleSpecialty}
            onClearFilters={clearFilters}
            sortBy={sortBy}
            sortOptions={catalogSortOptions}
            onSortChange={(value) => setSortBy(value as SortValue)}
          />

          {isLoading ? (
            <div className="flex h-96 flex-col items-center justify-center gap-4">
              <AnimatedIcon.Ellipses className="size-24 text-primary" />

              <span className="text-text-light">Carregando catálogo de psicólogos</span>
            </div>
          ) : filteredPsychologists.length === 0 ? (
            <EmptyListComponent
              title="Nenhum psicólogo encontrado"
              message="Tente limpar os filtros ou busque por outro termo para localizar profissionais."
              element={
                <ButtonComponent color="primary" onClick={clearFilters}>
                  Limpar filtros
                </ButtonComponent>
              }
            />
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredPsychologists.map((psychologist) => (
                <PsychologistCard
                  key={psychologist.id}
                  psychologist={psychologist}
                  onOpen={handleOpenPsychologist}
                  priceLevel={getPriceLevel(psychologist.pricePerSession)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
