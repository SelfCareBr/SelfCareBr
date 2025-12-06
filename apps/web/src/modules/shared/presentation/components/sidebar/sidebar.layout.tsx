import SelfCareLogo from '@assets/images/logo.png'
import { IconContext } from 'react-icons'
import { useLocation, useNavigate } from 'react-router-dom'
import { tv } from 'tailwind-variants'

import { useAuth } from '@/modules/auth/presentation/contexts/authentication-context'

import { SidebarMenu } from './components/sidebar-menu'
import { sidebarMenusConfig } from './config/sidebar-menus.config'

export function SideBarComponent() {
  const navigate = useNavigate()
  const { account } = useAuth()

  const { pathname } = useLocation()

  const { subMenu } = sidebarStyles()

  const menus =
    account?.type === 'psychologist'
      ? [
          {
            title: 'Minhas consultas',
            path: '/psicologos/minhas-consultas',
          },
        ]
      : sidebarMenusConfig

  return (
    <aside className="flex h-fit min-h-full w-56 flex-col border-r-[0.5px] border-stroke px-4">
      <IconContext.Provider value={{ className: 'h-6 w-6' }}>
        <div className="flex w-full justify-center pt-6">
          <img src={SelfCareLogo} alt="Logo Self Care" className="h-32 w-auto" />
        </div>

        {menus.map(({ submenus, ...props }) => (
          <SidebarMenu
            key={props.path}
            {...props}
            onClick={() => {
              if (!submenus) navigate(props.path)
            }}
          >
            {submenus?.map(({ title, path }) => (
              <button
                key={path}
                className={subMenu({ isSelected: pathname.includes(path) })}
                onClick={() => navigate(path)}
              >
                {title}
              </button>
            ))}
          </SidebarMenu>
        ))}
      </IconContext.Provider>
    </aside>
  )
}

const sidebarStyles = tv({
  slots: {
    subMenu: 'mt-4 w-full p-2 text-left text-sm text-text',
  },
  variants: {
    isSelected: {
      true: {
        subMenu: 'rounded-lg bg-primary/5 text-primary shadow-sm',
      },
    },
  },
})
