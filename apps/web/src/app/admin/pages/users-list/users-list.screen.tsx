import { compareStrings } from '@frontend/common/utils'
import {
  Add,
  AnimatedIcon,
  ButtonComponent,
  EmptyListComponent,
  ListComponent,
} from '@frontend/web/ui'

import { CreateUserSlideOver } from '@/modules/admin/components/create-user-slide-over/create-user-slide-over'
import { DeactivateUserDialog } from '@/modules/admin/components/deactivate-user-dialog/deactivate-user-dialog'
import { UserListItem } from '@/modules/admin/components/user-list-item/user-list-item'
import { UpdateUserSlideOver } from '@/modules/admin/components/update-user-slide-over/update-user-slide-over'
import { useListUsers } from '@/modules/users/hooks/use-list-users'
import { UserModel } from '@/modules/users/models/user'
import { useSearchBar } from '@/modules/shared/presentation/contexts/search-bar.context'
import { useScreenCurrentActionState } from '@/modules/shared/presentation/hooks/use-screen-current-action-state'

export function UsersListScreen() {
  const { search, clear } = useSearchBar()

  const { screenCurrentActionState, dispatchScreenAction } =
    useScreenCurrentActionState<UserModel>()

  const { usersList, isLoading } = useListUsers()

  const filteredUsers = usersList?.filter((user) =>
    compareStrings(`${user.name}${user.cpf}${user.email}${user.phone}`, search)
  )

  return (
    <>
      <main className="flex h-full flex-col overflow-auto pb-6">
        <div className="px-6">
          <div className="flex items-center justify-between px-2 py-6">
            <h3 className="font-serif text-5xl text-black">Usuários</h3>

            <div className="flex items-center gap-6">
              <ButtonComponent
                startIcon={<Add />}
                onClick={() => dispatchScreenAction({ status: 'creating' })}
              >
                Usuário
              </ButtonComponent>
            </div>
          </div>

          <div className="flex w-full items-center gap-2 border-b border-b-stroke" />
        </div>

        <div className="overflow-auto px-6">
          {isLoading ? (
            <div className="flex flex-1 flex-col items-center justify-center">
              <AnimatedIcon.Ellipses className="size-24 text-primary" />

              <span>Criando Usuário</span>
            </div>
          ) : (
            <ListComponent<UserModel>
              className="overflow-visible"
              isLoading={isLoading}
              data={filteredUsers}
              ListEmptyComponent={() => (
                <EmptyListComponent
                  title="Nenhum usuário encontrado"
                  message={`Não foi possível localizar nenhum usuário pelo termo buscado: ${search}`}
                  element={<ButtonComponent onClick={clear}>Limpar Busca</ButtonComponent>}
                />
              )}
              keyExtractor={(item) => item.id ?? ''}
              renderItem={({ item }) => (
                <UserListItem userListItem={item} dispatchScreenAction={dispatchScreenAction} />
              )}
            />
          )}
        </div>
      </main>

      <CreateUserSlideOver
        isOpen={screenCurrentActionState.status === 'creating'}
        onClose={() => dispatchScreenAction({ status: 'idle' })}
      />

      <UpdateUserSlideOver
        isOpen={screenCurrentActionState.status === 'updating'}
        onClose={() => dispatchScreenAction({ status: 'idle' })}
        user={screenCurrentActionState.item ?? ({} as UserModel)}
      />

      <DeactivateUserDialog
        isOpen={screenCurrentActionState.status === 'removing'}
        onClose={() => dispatchScreenAction({ status: 'idle' })}
        userId={screenCurrentActionState.item?.id}
      />
    </>
  )
}
