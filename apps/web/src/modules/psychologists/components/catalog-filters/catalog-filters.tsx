import { ButtonComponent, Chip, Funnel, Listbox } from '@frontend/web/ui'
import { twMerge } from 'tailwind-merge'

type SortOption = {
  value: string
  label: string
}

type CatalogFiltersProps = {
  sortOptions: SortOption[]
  sortBy: SortOption['value']
  onSortChange: (value: SortOption['value']) => void
  availableSpecialties: string[]
  selectedSpecialties: string[]
  onToggleSpecialty: (specialty: string) => void
  onClearFilters: () => void
}

export function CatalogFilters({
  availableSpecialties,
  selectedSpecialties,
  onToggleSpecialty,
  onClearFilters,
  sortBy,
  sortOptions,
  onSortChange,
}: CatalogFiltersProps) {
  const formatSortValue = (value: unknown) =>
    sortOptions.find((option) => option.value === value)?.label ?? 'Ordenar por'

  return (
    <div className="rounded-2xl border border-stroke bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3 text-text">
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary/5 text-primary">
            <Funnel />
          </div>

          <div className="flex flex-col">
            <span className="text-sm text-text-light">Filtros rápidos</span>

            <strong className="text-base text-title">Especialidades e ordenação</strong>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Listbox value={sortBy} onChange={onSortChange}>
            <Listbox.Button className="flex min-w-52 items-center gap-2 rounded-xl border border-stroke bg-background px-3 py-2 text-sm text-text shadow-sm">
              <Listbox.ValueOrPlaceholder placeholder="Ordenar por" format={formatSortValue} />

              <Listbox.Chevron />
            </Listbox.Button>

            <Listbox.Options>
              {sortOptions.map((option) => (
                <Listbox.Option key={option.value} value={option.value}>
                  {option.label}
                </Listbox.Option>
              ))}
            </Listbox.Options>
          </Listbox>

          <ButtonComponent mode="transparent" color="primary" onClick={onClearFilters}>
            Limpar filtros
          </ButtonComponent>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {availableSpecialties.length === 0 && (
          <span className="text-sm text-text-light">
            Ainda não há especialidades cadastradas para filtrar.
          </span>
        )}

        {availableSpecialties.map((specialty) => {
          const isActive = selectedSpecialties.includes(specialty)

          return (
            <Chip
              key={specialty}
              onClick={() => onToggleSpecialty(specialty)}
              className={twMerge(
                'cursor-pointer border border-transparent bg-primary/5 text-sm text-primary hover:border-primary/30 hover:bg-primary/10',
                isActive && 'border-primary bg-primary text-white shadow-sm'
              )}
            >
              {specialty}
            </Chip>
          )
        })}
      </div>
    </div>
  )
}
