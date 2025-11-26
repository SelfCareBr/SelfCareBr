import { MultiSelect, Tabs } from '@frontend/web/ui'

import { UserPermission } from '../../domain/models/user.model'
import { UserCitiesFilterSelect } from '../user-cities-filter-select/user-cities-filter-select'

export const userPermissionResourcesMap = {
  cities: 'Cidades',
  establishments: 'Estabelecimentos',
  categories: 'Categorias',
  plans: 'Planos',
  campaign: 'Campanhas',
  help: 'Ajuda',
  banners: 'Banners',
  users: 'Usuários',
} as const

type UserPermissionResource = UserPermission['resource']

const mockUser = {
  id: '1',
  name: 'Fulano de Tal',
  createdAt: '2023-01-01',
  createdByUser: {
    id: '2',
    name: 'Administrador',
  },
  cityPermissions: [{ resource: 'cities', actions: ['read', 'update'] }],
  establishmentPermissions: [{ resource: 'establishments', actions: ['read', 'create'] }],
  usersPermissions: [{ resource: 'users', actions: ['read'] }],
  categoryPermissions: [],
  plansPermissions: [],
  campaignPermissions: [],
  helpPermissions: [{ resource: 'help', actions: ['read', 'create', 'update'] }],
  bannersPermissions: [],
}

export function UpdateUserPermissionTabs() {
  const user = mockUser

  const resources = Object.keys(userPermissionResourcesMap) as UserPermissionResource[]

  const allPermissions = [
    ...(user.cityPermissions || []),
    ...(user.establishmentPermissions || []),
    ...(user.usersPermissions || []),
    ...(user.categoryPermissions || []),
    ...(user.plansPermissions || []),
    ...(user.campaignPermissions || []),
    ...(user.helpPermissions || []),
    ...(user.bannersPermissions || []),
  ]

  const resolvedValue = resources.reduce(
    (accumulator, current) => {
      accumulator[current] = []
      const resource = allPermissions.find((item) => item.resource === current)
      if (resource) {
        accumulator[current] = resource.actions
      }
      return accumulator
    },
    {} as Record<UserPermissionResource, string[]>
  )

  return (
    <div className="w-full py-6">
      <Tabs>
        <Tabs.Panels>
          {resources.map((tab) => (
            <Tabs.Panel key={tab} className="mt-6">
              <div className="flex w-full flex-col">
                <span className="mb-6 text-light-gray">
                  {`Controle quais ações esse usuário pode realizar em ${userPermissionResourcesMap[tab].toLowerCase()}`}
                </span>

                <MultiSelect value={resolvedValue[tab]} onChange={() => ''}>
                  <div className="flex items-center gap-2">
                    <MultiSelect.Option
                      id={`${tab}-read`}
                      option="read"
                      data-testid={`${tab}-read-checkbox`}
                    />

                    <label htmlFor={`${tab}-read`}>Visualizar</label>
                  </div>

                  <div className="flex items-center gap-2">
                    <MultiSelect.Option
                      id={`${tab}-create`}
                      option="create"
                      data-testid={`${tab}-create-checkbox`}
                      data-cy={`${tab}-create-checkbox`}
                    />

                    <label htmlFor={`${tab}-create`}>Cadastrar</label>
                  </div>

                  <div className="flex items-center gap-2">
                    <MultiSelect.Option
                      id={`${tab}-update`}
                      option="update"
                      data-testid={`${tab}-update-checkbox`}
                    />

                    <label htmlFor={`${tab}-update`}>Modificar</label>
                  </div>
                </MultiSelect>

                <span className="mt-6 text-light-gray">
                  {`Controle quais ações esse usuário pode realizar em ${userPermissionResourcesMap[tab].toLowerCase()}`}
                </span>

                <UserCitiesFilterSelect />
              </div>
            </Tabs.Panel>
          ))}
        </Tabs.Panels>
      </Tabs>
    </div>
  )
}
