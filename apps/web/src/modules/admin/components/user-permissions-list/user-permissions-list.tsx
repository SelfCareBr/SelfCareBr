import { Tabs } from '@frontend/web/ui'

import { UpdateUserPermissionTabs } from '../user-permissions/user-permissions-tab'

export function UserPermissionsList() {
  return (
    <div className="flex w-full flex-col">
      <Tabs>
        <Tabs.List mode="rounded">
          <Tabs.Tab>Cidades</Tabs.Tab>

          <Tabs.Tab>Estabelecimentos</Tabs.Tab>

          <Tabs.Tab>Usuários</Tabs.Tab>

          <Tabs.Tab>Categorias</Tabs.Tab>

          <Tabs.Tab>Planos</Tabs.Tab>

          <Tabs.Tab>Campanhas</Tabs.Tab>

          <Tabs.Tab>Ajuda</Tabs.Tab>

          <Tabs.Tab>Banners</Tabs.Tab>

          <Tabs.Tab>Usuários</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panels>
          <Tabs.Panel>
            <UpdateUserPermissionTabs />
          </Tabs.Panel>
        </Tabs.Panels>
      </Tabs>
    </div>
  )
}
