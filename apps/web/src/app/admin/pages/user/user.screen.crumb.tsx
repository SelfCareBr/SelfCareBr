import { Crumb, CrumbProps } from '@frontend/web/ui'

export function UserScreenCrumb(props: CrumbProps) {
  return (
    <Crumb isLoading={false} {...props}>
      Usuário #
    </Crumb>
  )
}
