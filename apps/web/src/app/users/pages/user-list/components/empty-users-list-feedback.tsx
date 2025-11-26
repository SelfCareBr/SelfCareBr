import { ButtonComponent, EmptyListComponent } from '@frontend/web/ui'

type EmptyUsersListFeedbackProps = {
  search: string
  clear: () => void
}

export function EmptyUsersListFeedback(props: EmptyUsersListFeedbackProps) {
  if (props.search) {
    return (
      <EmptyListComponent
        title="Nenhuma usuário encontrado"
        message={`Termo buscado: ${props.search}`}
        element={
          <ButtonComponent onClick={props.clear} color="destructive">
            Limpar Busca
          </ButtonComponent>
        }
      />
    )
  }

  return (
    <EmptyListComponent
      message="Nenhuma usuário encontrado"
      title="Ainda não existe nenhuma usuário"
    />
  )
}
