import {
  Search,
  ButtonComponent,
  XCircle,
  Notifications,
  ChevronDown,
  Person,
  Exit,
  Dropdown,
} from '@frontend/web/ui'
import { Link, UIMatch, useMatches } from 'react-router-dom'
import { tv } from 'tailwind-variants'

import { useAuth } from '@/modules/auth/presentation/contexts/authentication-context'
import { useLoggedPsychologist } from '@/modules/psychologists/hooks/use-logged-psychologist'
import { LoggedUserAvatar } from '@/modules/users/components/logged-user-avatar/logged-user-avatar'
import { useLoggedUser } from '@/modules/users/hooks/use-logged-user'

import { useSearchBar } from '../contexts/search-bar.context'

type SearchBarConfigProps = {
  searchBarConfig: {
    title: string | React.ReactNode
    hidden?: boolean
  }
}

type RouteMatchCrumbProps = UIMatch<unknown, SearchBarConfigProps | undefined>

export function Header() {
  const { signOut, account } = useAuth()
  const { search, setSearch, clear } = useSearchBar()
  const { psychologist } = useLoggedPsychologist()
  const { user } = useLoggedUser()

  const matches = useMatches() as RouteMatchCrumbProps[]

  const searchBarConfigMatches = matches
    .filter((match) => match.handle?.searchBarConfig)
    .map((match) => match?.handle?.searchBarConfig)

  const searchBarConfig = searchBarConfigMatches.pop()

  const { container, searchInput, searchIcon } = headerStyles({
    isSearchBarHidden: searchBarConfig?.hidden || false,
  })

  const profileName =
    account?.type === 'psychologist'
      ? (psychologist?.name ?? account.psychologist.name)
      : (user?.name ?? account?.user.name)

  const signUserOut = async () => {
    await signOut()
  }

  return (
    <div className="px-6 pt-6">
      <div className={container()}>
        <div className="flex flex-1 items-center gap-3  rounded-md border-none focus:outline">
          <span>
            <Search className={searchIcon()} />
          </span>

          <input
            type="text"
            placeholder={`Pesquisar em ${searchBarConfig?.title}`}
            className={searchInput()}
            onChange={(event) => setSearch(event.target.value)}
            value={search}
            name={`Search ${searchBarConfig?.title}`}
            data-cy="header-search"
          />

          {search.length > 0 && (
            <ButtonComponent
              className="ml-auto mr-4 w-full justify-end text-warning"
              color="primary"
              mode="transparent"
              startIcon={<XCircle />}
              onClick={clear}
            >
              Limpar busca
            </ButtonComponent>
          )}
        </div>

        <div className="flex items-center gap-4">
          <Notifications className="size-6 text-primary" />

          <div className="mx-4 h-6 border-r border-stroke" />

          <Dropdown>
            <button className="flex items-center gap-2">
              <LoggedUserAvatar size="small" />

              <span className="text-base">{profileName}</span>

              <ChevronDown className="size-6 text-primary" />
            </button>

            <Dropdown.Items>
              <Link to="/perfil">
                <Dropdown.Item icon={<Person />}>Perfil</Dropdown.Item>
              </Link>

              <Dropdown.Item icon={<Exit />} onClick={signUserOut}>
                Sair
              </Dropdown.Item>
            </Dropdown.Items>
          </Dropdown>
        </div>
      </div>
    </div>
  )
}

const headerStyles = tv({
  slots: {
    container: 'flex w-full items-center border-b border-stroke pb-4',
    searchIcon: 'size-6 text-text',
    searchInput:
      'w-full items-center border-none bg-background outline-none placeholder:text-base placeholder:text-text',
  },
  variants: {
    isSearchBarHidden: {
      true: {
        container: 'border-none',
        searchInput: 'invisible',
        searchIcon: 'invisible',
      },
    },
  },
})
