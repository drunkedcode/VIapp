
import { useState } from 'react'
import CampaignCard from '../components/CampaignCard'

interface CampaignsTabProps {
  location: string
  period: string
}

type CampaignFilter = 'All' | 'Reels' | 'Ads'

const FILTERS: { key: CampaignFilter; label: string }[] = [
  { key: 'All', label: 'Todas' },
  { key: 'Reels', label: 'Reels' },
  { key: 'Ads', label: 'Ads' },
]

const MOCK_CAMPAIGNS = [
  {
    id: '1',
    title: 'Churrasco em Casa',
    type: 'Reel' as const,
    date: '12 de Jul',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400',
    status: 'Ativa' as const,
    views: '24.5k',
    clicks: '1.8k',
    followers: '120',
    location: 'batel',
  },
  {
    id: '2',
    title: 'Oferta da Semana',
    type: 'Ads' as const,
    date: '08 de Jul',
    image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400',
    status: 'Finalizada' as const,
    views: '18.7k',
    clicks: '1.2k',
    followers: '85',
    location: 'batel',
  },
  {
    id: '3',
    title: 'Carnes Premium',
    type: 'Reel' as const,
    date: '01 de Jul',
    image: 'https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=400',
    status: 'Finalizada' as const,
    views: '12.3k',
    clicks: '980',
    followers: '67',
    location: 'capao',
  },
  {
    id: '4',
    title: 'Combo Especial',
    type: 'Ads' as const,
    date: '28 de Jun',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=400',
    status: 'Ativa' as const,
    views: '9.8k',
    clicks: '740',
    followers: '42',
    location: 'capao',
  },
]

export default function CampaignsTab({
  location,
}: CampaignsTabProps) {
  const [filter, setFilter] = useState<CampaignFilter>('All')

  const campaigns = MOCK_CAMPAIGNS.filter((campaign) => {
    const matchesLocation =
      location === 'all' || campaign.location === location

    const matchesType =
      filter === 'All' ||
      (filter === 'Reels' && campaign.type === 'Reel') ||
      (filter === 'Ads' && campaign.type === 'Ads')

    return matchesLocation && matchesType
  })

  return (
    <div className="flex flex-col gap-3">
      <div>
        <h2 className="text-lg font-bold text-gray-900">
          Campanhas
        </h2>
        <p className="text-xs text-gray-500">
          Desempenho das suas publicidades e Reels.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2 rounded-xl bg-gray-100 p-1">
        {FILTERS.map((item) => {
          const active = filter === item.key

          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setFilter(item.key)}
              aria-pressed={active}
              className={`rounded-lg px-2 py-2.5 text-xs font-bold transition-colors ${
                active
                  ? 'bg-yellow-400 text-gray-950 shadow-sm'
                  : 'text-gray-600 hover:bg-white'
              }`}
            >
              {item.label}
            </button>
          )
        })}
      </div>

      {campaigns.length > 0 ? (
        <div className="flex flex-col gap-3">
          {campaigns.map((campaign) => (
            <CampaignCard
              key={campaign.id}
              title={campaign.title}
              type={campaign.type}
              date={campaign.date}
              image={campaign.image}
              status={campaign.status}
              views={campaign.views}
              clicks={campaign.clicks}
              followers={campaign.followers}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-gray-200 py-10 text-center">
          <p className="text-sm font-semibold text-gray-700">
            Nenhuma campanha encontrada
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Não existem campanhas para esta localização e filtro.
          </p>
        </div>
      )}
    </div>
  )
}
