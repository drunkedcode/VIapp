
import type { ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Newspaper, Film, History } from 'lucide-react'

import Tabs, { type TabItem } from '@/Shared/ui/Tabs/Tabs'

import MuralTab from './tabs/MuralTab'
import ReelsTab from './tabs/ReelsTab'
import HistoryTab from './tabs/HistoryTab'

type TabKey = 'Mural' | 'Reels' | 'History'

const ALL_TABS: TabItem<TabKey>[] = [
  { key: 'Mural', label: 'Mural', icon: Newspaper },
  { key: 'Reels', label: 'Reels', icon: Film },
  { key: 'History', label: 'Histórico', icon: History },
]

const CONTENT: Record<TabKey, () => ReactNode> = {
  Mural: () => <MuralTab />,
  Reels: () => <ReelsTab />,
  History: () => <HistoryTab />,
}

const isTabKey = (value: string | null): value is TabKey =>
  ALL_TABS.some((tab) => tab.key === value)

export default function Ads() {
  const [searchParams, setSearchParams] = useSearchParams()

  const rawTab = searchParams.get('tab')
  const currentTab: TabKey = isTabKey(rawTab) ? rawTab : 'Mural'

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
        ariaLabel="Gerenciamento de publicações"
      />

      <div className="mt-2">
        {CONTENT[currentTab]()}
      </div>
    </div>
  )
}
