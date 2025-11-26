import { ReactNode } from 'react'

import { ChevronRight, CrumbProps } from '@frontend/web/ui'
import { Link, UIMatch, useMatches } from 'react-router-dom'
import { twMerge } from 'tailwind-merge'

type HandleCrumbProps = {
  crumb: (props: CrumbProps) => ReactNode
}

type RouteMatchCrumbProps = UIMatch<unknown, HandleCrumbProps | undefined>

export function BreadCrumbs() {
  const matches = useMatches() as RouteMatchCrumbProps[]

  const crumbMatches = matches.filter((match) => match.handle?.crumb)

  return (
    <div className="mt-6 px-6">
      <nav className="row-span-1 flex w-full rounded-lg border border-stroke bg-white px-6 py-4 text-text">
        <ol className="inline-flex items-center gap-2">
          {crumbMatches.map((match, index) => {
            const Crumb = match.handle?.crumb

            if (!Crumb) return null

            const isLast = index === crumbMatches.length - 1

            return (
              <li key={index} className={twMerge('flex items-center', isLast && 'text-primary')}>
                <Link to={match.pathname} className="flex">
                  <Crumb isActive={isLast} />
                </Link>

                {!isLast && <ChevronRight className="ml-2 text-text" />}
              </li>
            )
          })}
        </ol>
      </nav>
    </div>
  )
}
