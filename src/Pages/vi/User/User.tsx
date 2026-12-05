
import type { ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { UserRound, Heart, Settings } from 'lucide-react'
import Tabs, { type TabItem } from '@/Shared/ui/Tabs/Tabs'
import ProfileDetails from './tabs/ProfileDetails'
import Interests from './tabs/Interests'
import AccountSettings from './tabs/AccountSettings'

type TabKey = 'Profile' | 'Interests' | 'Account'

const ALL_TABS: TabItem<TabKey>[] = [
  { key: 'Profile', label: 'Meu perfil', icon: UserRound },
  { key: 'Interests', label: 'Interesses', icon: Heart },
  { key: 'Account', label: 'Conta', icon: Settings },
]

const CONTENT: Record<TabKey, () => ReactNode> = {
  Profile: () => <ProfileDetails />,
  Interests: () => <Interests />,
  Account: () => <AccountSettings />,
}

const isTabKey = (value: string | null): value is TabKey =>
  ALL_TABS.some((tab) => tab.key === value)

export default function User() {
  const [searchParams, setSearchParams] = useSearchParams()

  const rawTab = searchParams.get('tab')
  const currentTab: TabKey = isTabKey(rawTab) ? rawTab : 'Profile'

  const changeTab = (tab: TabKey) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        next.set('tab', tab)
        return next
      },
      { replace: true },
    )
  }

  return (
    <div className="flex min-w-0 w-full flex-col gap-2">
      <Tabs
        tabs={ALL_TABS}
        active={currentTab}
        onChange={changeTab}
        variant="top"
        ariaLabel="Seções do perfil"
      />

      <div className="mt-2">
        {CONTENT[currentTab]()}
      </div>
    </div>
  )
}
