
import { Outlet, useLocation } from 'react-router-dom'

import Navbar from '../Navbar'
import Sidebar from '../Sidebar'
import BusinessBottomNav from './BusinessBottomNav'

import { shouldShowBusinessBottomNav } from './secondaryPages'

export default function BusinessLayout() {
  const { pathname } = useLocation()

  const showBusinessBottomNav = shouldShowBusinessBottomNav(pathname)

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <Navbar />

      <main
        className={`flex-1 ${
          showBusinessBottomNav
            ? 'pb-[calc(5rem+env(safe-area-inset-bottom))]'
            : ''
        }`}
      >
        <Outlet />
      </main>

      {showBusinessBottomNav && <BusinessBottomNav />}

      <Sidebar />
    </div>
  )
}
