import { Tabs } from '@frontend/web/ui'
import { useNavigate, useLocation } from 'react-router-dom'

export type UserListDataTabsProps = {
  path: string
  title: string
}

export const userListInfoTabs: UserListDataTabsProps[] = [
  {
    path: 'informacoes',
    title: 'Informações',
  },
  {
    path: 'assinaturas',
    title: 'Assinatura',
  },
  {
    path: 'cupons',
    title: 'Cupons',
  },
  {
    path: 'convide-um-amigo',
    title: 'Convide um Amigo',
  },
]

export function UserDataTabs() {
  const navigate = useNavigate()
  const location = useLocation()

  const currentPath = location.pathname.split('/').pop()

  const activeTabIndex = userListInfoTabs.findIndex((tab) => tab.path === currentPath)

  const handleTabChange = (index: number) => {
    navigate(`${userListInfoTabs[index].path}`, { replace: true })
  }

  return (
    <Tabs
      selectedIndex={activeTabIndex}
      onChange={handleTabChange}
      as="div"
      className="mt-6 w-full px-2 py-6"
    >
      <Tabs.List>
        {userListInfoTabs.map((tab) => (
          <Tabs.Tab key={tab.path}>{tab.title}</Tabs.Tab>
        ))}
      </Tabs.List>
    </Tabs>
  )
}
