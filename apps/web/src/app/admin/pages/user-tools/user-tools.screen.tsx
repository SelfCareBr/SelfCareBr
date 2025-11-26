import { ChevronRight } from '@frontend/web/ui'
import { IconContext } from 'react-icons'

import { toolsMenus } from './fixtures/tools-menus.fixture'

export function UserToolsScreen() {
  return (
    <main className="h-full overflow-y-auto">
      <div className="w-full pl-6">
        <h1 className="block py-6 text-4xl font-bold">Ferramentas</h1>

        <div className="mt-4 flex w-full items-center gap-2 border-b-[0.8px] border-b-light-gray/30" />

        <IconContext.Provider value={{ className: 'size-9' }}>
          {toolsMenus?.map(({ title, path, icon: Icon, description }) => (
            <a
              key={title}
              target="_blank"
              rel="noopener noreferrer"
              href={path}
              className="flex w-full cursor-pointer items-center justify-between border-b-[0.8px] border-b-light-gray/30 py-6 transition-colors duration-200 hover:bg-black/5 active:bg-black/10"
            >
              <div className="flex items-center justify-between py-6">
                <div className="flex items-center gap-4">
                  <Icon
                    className="size-12 shrink-0 text-primary"
                    aria-hidden
                    focusable="false"
                  ></Icon>

                  <div>
                    <h2 className="text-base tracking-widest text-text">{title}</h2>

                    <div className="flex flex-row items-center gap-2">
                      <span className="text-sm text-text-light">{description}</span>
                    </div>
                  </div>
                </div>
              </div>

              <ChevronRight className="size-6 text-primary" />
            </a>
          ))}
        </IconContext.Provider>
      </div>
    </main>
  )
}
