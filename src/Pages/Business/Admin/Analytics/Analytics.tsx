
import { useState, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { LayoutGrid, Megaphone, Users, MessageCircle } from 'lucide-react'

import Tabs, { type TabItem } from '@/Shared/ui/Tabs/Tabs'

import OverviewTab from './tabs/OverviewTab'
import CampaignsTab from './tabs/CampaignsTab'
import FollowersTab from './tabs/FollowersTab'
import CommentsTabs from './tabs/CommentsTabs'

type TabKey = 'Overview' | 'Campaigns' | 'Followers' | 'Comments'

const ALL_TABS: TabItem<TabKey>[] = [
  { key: 'Overview', label: 'Visão Geral', icon: LayoutGrid },
  { key: 'Campaigns', label: 'Campanhas', icon: Megaphone },
  { key: 'Followers', label: 'Seguidores', icon: Users },
  { key: 'Comments',  label: 'Comentarios', icon: MessageCircle }
]

const CONTENT: Record<TabKey, (location: string, period: string) => ReactNode> = {
  Overview: (location, period) => (
    <OverviewTab location={location} period={period} />
  ),
  Campaigns: (location, period) => (
    <CampaignsTab location={location} period={period} />
  ),
  Followers: (location, period) => (
    <FollowersTab location={location} period={period} />
  ),
  Comments: (location, period) => (
    <CommentsTabs location={location} period= {period} /> 
  )
}

const isTabKey = (value: string | null): value is TabKey =>
  ALL_TABS.some((tab) => tab.key === value)

export default function Analytics() {
  const [searchParams, setSearchParams] = useSearchParams()

  const [location, setLocation] = useState('all')
  const [period, setPeriod] = useState('30')

  const rawTab = searchParams.get('tab')
  const currentTab: TabKey = isTabKey(rawTab) ? rawTab : 'Overview'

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
        ariaLabel="Analytics"
      />

      <section className="container section">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Analytics
            </h2>
            <p className="text-xs text-gray-500">
              Acompanhe o desempenho do seu negócio.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              aria-label="Filtrar por localização"
              className="max-w-[145px] rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-700 outline-none focus:border-yellow-400"
            >
              <option value="all">Todas</option>
              <option value="batel">Batel</option>
              <option value="capao">Capão Raso</option>
            </select>

            <select
              value={period}
              onChange={(event) => setPeriod(event.target.value)}
              aria-label="Selecionar período"
              className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-700 outline-none focus:border-yellow-400"
            >
              <option value="7">7 dias</option>
              <option value="30">30 dias</option>
              <option value="90">90 dias</option>
            </select>
          </div>
        </div>

        {CONTENT[currentTab](location, period)}
      </section>
    </div>
  )
}
