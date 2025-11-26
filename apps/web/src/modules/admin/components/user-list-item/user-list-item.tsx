import {
  AvatarComponent,
  Dropdown,
  Ellipsis,
  IconButtonComponent,
  Pencil,
  Trash,
} from '@frontend/web/ui'

import { UserModel } from '@/modules/users/models/user'
import { CreatedBySectionHeader } from '@/modules/shared/presentation/components/created-by-section-header'
import { ScreenActionDispatcher } from '@/modules/shared/presentation/hooks/use-screen-current-action-state'

export type UserListItemProps = {
  userListItem: UserModel
  dispatchScreenAction: ScreenActionDispatcher<UserModel>
}

export function UserListItem({ userListItem, dispatchScreenAction }: UserListItemProps) {
  return (
    <div className="border-b border-stroke">
      <span className="flex flex-row gap-4 rounded-lg px-2 py-6">
        <AvatarComponent name={userListItem?.name} src={userListItem?.avatar} size="base" />

        <div className="flex flex-col gap-2">
          <div className="flex items-center text-base text-text">
            <span className="text-base font-medium text-title">{userListItem.name}</span>
          </div>

          <div className="flex flex-row items-center gap-2">
            {userListItem?.createdAt && (
              <CreatedBySectionHeader
                className="mt-0"
                createdAt={userListItem?.createdAt ?? ''}
                createdBy={userListItem.createdByUser?.name}
              />
            )}
          </div>
        </div>

        <div className="ml-auto flex items-center gap-4">
          <Dropdown className="ml-auto" onClick={(e) => e.stopPropagation()}>
            <IconButtonComponent mode="transparent" onClick={(e) => e.stopPropagation()} asChild>
              <Dropdown.Button>
                <Ellipsis />
              </Dropdown.Button>
            </IconButtonComponent>

            <Dropdown.Items>
              <Dropdown.Item
                icon={<Pencil />}
                onClick={() => dispatchScreenAction({ status: 'updating', item: userListItem })}
              >
                Editar
              </Dropdown.Item>

              <Dropdown.Item
                icon={<Trash />}
                onClick={() => dispatchScreenAction({ status: 'removing', item: userListItem })}
              >
                Deletar
              </Dropdown.Item>
            </Dropdown.Items>
          </Dropdown>
        </div>
      </span>
    </div>
  )
}
