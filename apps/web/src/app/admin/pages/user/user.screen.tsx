import { createElement } from 'react'

import { Dropdown, Ellipsis, IconButtonComponent, Pencil, Spinner, Trash } from '@frontend/web/ui'
import { Outlet, useParams } from 'react-router-dom'

import { DeactivateUserDialog } from '@/modules/admin/components/deactivate-user-dialog/deactivate-user-dialog'
import { UpdateUserSlideOver } from '@/modules/admin/components/update-user-slide-over/update-user-slide-over'
import { UserModel } from '@/modules/admin/domain/models/user.model'
import { CreatedBySectionHeader } from '@/modules/shared/presentation/components/created-by-section-header'
import { useScreenCurrentActionState } from '@/modules/shared/presentation/hooks/use-screen-current-action-state'
import { useShowUser } from '@/modules/users/hooks/use-show-user'

import { UserDataTabs } from './components/user-data-tabs'

export function UserScreen() {
  const { userId } = useParams<string>()

  const { user, isLoading: isShowUserLoading } = useShowUser(userId ?? '')

  const { screenCurrentActionState, dispatchScreenAction } =
    useScreenCurrentActionState<UserModel>()

  return (
    <>
      {createElement(() => {
        if (isShowUserLoading) {
          return (
            <div className="flex h-96 items-center justify-center">
              <Spinner aria-label="Carregando usuário" size="lg" />
            </div>
          )
        }

        if (!user) {
          return (
            <div className="flex h-full min-w-28 items-center justify-center self-center">
              <span>Não foi possível recuperar as informações do usuário</span>
            </div>
          )
        }
        return (
          <main className="flex h-full flex-1 flex-col overflow-auto pb-6">
            <div className="px-6">
              <div className="flex items-center justify-between border-b border-b-stroke px-2 py-6">
                <div className="flex flex-col gap-4">
                  <h3 className="font-serif text-5xl text-black">{`${user.name}`}</h3>

                  <CreatedBySectionHeader className="mt-0" createdAt={user?.createdAt ?? ''} />
                </div>

                <Dropdown className="ml-auto" onClick={(e) => e.stopPropagation()}>
                  <IconButtonComponent
                    mode="transparent"
                    aria-label={`Abrir Menu ${user.name}`}
                    onClick={(e) => e.stopPropagation()}
                    asChild
                  >
                    <Dropdown.Button className="bg-primary">
                      <Ellipsis className="text-background" />
                    </Dropdown.Button>
                  </IconButtonComponent>

                  <Dropdown.Items>
                    <Dropdown.Item
                      icon={<Pencil />}
                      onClick={() => dispatchScreenAction({ status: 'updating' })}
                    >
                      Editar
                    </Dropdown.Item>

                    <Dropdown.Item
                      icon={<Trash />}
                      onClick={() => dispatchScreenAction({ status: 'removing' })}
                    >
                      Deletar
                    </Dropdown.Item>
                  </Dropdown.Items>
                </Dropdown>
              </div>

              <UserDataTabs />

              <Outlet />
            </div>
          </main>
        )
      })}

      <UpdateUserSlideOver
        isOpen={screenCurrentActionState.status === 'updating'}
        onClose={() => dispatchScreenAction({ status: 'idle' })}
        user={user}
      />

      <DeactivateUserDialog
        isOpen={screenCurrentActionState.status === 'removing'}
        onClose={() => dispatchScreenAction({ status: 'idle' })}
        userId={screenCurrentActionState.item?.id}
      />
    </>
  )
}
