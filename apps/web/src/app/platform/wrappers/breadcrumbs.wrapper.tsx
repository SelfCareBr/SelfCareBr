import { Outlet } from 'react-router-dom'

import { BreadCrumbs } from '@/modules/shared/presentation/components/breadcrumbs.layout'

export default function BreadcrumbsWrapper() {
  return (
    <>
      <BreadCrumbs />

      <Outlet />
    </>
  )
}
