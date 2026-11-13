
import { Outlet, useLocation } from 'react-router-dom'

import Navbar from './Navbar'
import BottomNav from './BottomNav'
import Sidebar from './Sidebar'

import { shouldShowBottomNav } from './secondaryPages'

export default function ViLayout() {
  const { pathname } = useLocation()

  const showBottomNav = shouldShowBottomNav(pathname)

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <Navbar />

      <main
        className={`flex-1 ${
          showBottomNav
            ? 'pb-[calc(5rem+env(safe-area-inset-bottom))]'
            : ''
        }`}
      >
        <Outlet />
      </main>

      {showBottomNav && <BottomNav />}

      <Sidebar />
    </div>
  )
}
