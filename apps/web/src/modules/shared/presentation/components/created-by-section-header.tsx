import { formatDate } from '@frontend/common/utils'
import { twMerge } from 'tailwind-merge'

export type CreatedBySectionHeaderProps = {
  isActive?: boolean
  createdAt: string | undefined
  createdBy?: string | undefined | null
  className?: string
}

export function CreatedBySectionHeader({
  isActive = true,
  createdAt,
  createdBy,
  className,
}: CreatedBySectionHeaderProps) {
  return (
    <div className={twMerge('mt-4 flex items-center gap-2 text-sm text-text-light', className)}>
      {isActive !== undefined && !isActive && (
        <>
          <span className="text-warning">Removido</span>

          <span className="text-warning">•</span>
        </>
      )}

      <span>Adicionado {formatDate(createdAt, "d 'de' MMMM, yyyy")}</span>

      {!!createdBy && (
        <>
          <span>•</span>

          <span>Criado por {createdBy}</span>
        </>
      )}
    </div>
  )
}
