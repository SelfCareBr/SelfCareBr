import { cpfMask, phoneMask } from '@frontend/common/utils'
import { AvatarComponent, ButtonComponent, EntityField } from '@frontend/web/ui'

import type { AccountModel } from '@/modules/auth/models/account.model'
import { CreatedBySectionHeader } from '@/modules/shared/presentation/components/created-by-section-header'
import { useScreenCurrentActionState } from '@/modules/shared/presentation/hooks/use-screen-current-action-state'
import { UpdateAvatarProfileSlideOver } from '@/modules/users/components/update-avatar-profile-slide-over/update-avatar-profile-slide-over'
import { UpdatePasswordSlideOver } from '@/modules/users/components/update-password-slide-over/update-password-slide-over'
import { useLoggedUser } from '@/modules/users/hooks/use-logged-user'

export function ProfileScreen() {
  const { user } = useLoggedUser()

  const { screenCurrentActionState, dispatchScreenAction } = useScreenCurrentActionState<
    AccountModel,
    'updating-avatar'
  >()

  const phone = user?.phone?.length === 13 ? user?.phone.slice(2) : user?.phone

  return (
    <>
      <main className="flex h-full flex-1 flex-col overflow-auto pb-6">
        <div className="px-6">
          <div className="flex w-full justify-between border-b border-b-stroke px-2 py-6">
            <div>
              <h1 className="text-4xl font-bold">{user?.name}</h1>

              <CreatedBySectionHeader createdAt={user?.createdAt ?? ''} />
            </div>
          </div>

          {(() => {
            if (!user) {
              return (
                <div className="flex h-96 items-center justify-center">
                  <span>Não foi possível recuperar as informações do perfil</span>
                </div>
              )
            }

            return (
              <div className="overflow-auto">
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
                      className="hover:text-primary-dark cursor-pointer"
                      onClick={() => dispatchScreenAction({ status: 'updating-avatar' })}
                    >
                      Atualizar
                    </ButtonComponent>
                  </div>
                </EntityField>

                <EntityField label="Nome do usuário">{user?.name}</EntityField>

                <EntityField label="CPF">{cpfMask.apply(user?.cpf)}</EntityField>

                <EntityField label="Telefone">{phoneMask.apply(phone)}</EntityField>

                <EntityField label="Senha">
                  <div className="flex items-center text-text">
                    <span className="flex-1">********</span>

                    <ButtonComponent
                      color="primary"
                      mode="transparent"
                      className="hover:text-primary-dark cursor-pointer"
                      onClick={() => dispatchScreenAction({ status: 'updating' })}
                    >
                      Atualizar
                    </ButtonComponent>
                  </div>
                </EntityField>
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
    </>
  )
}
