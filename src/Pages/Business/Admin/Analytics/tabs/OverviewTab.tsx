
import { Eye, MousePointerClick, Users, Lightbulb, ArrowRight } from 'lucide-react'

import MetricCard from '../components/MetricCard'
import AnalyticsChart from '../components/AnalyticsChart'
import CampaignCard from '../components/CampaignCard'

interface OverviewTabProps {
  location: string
  period: string
}

const LOCATION_DATA = {
  all: {
    views: '48.2k',
    clicks: '3.1k',
    followers: '612',
    viewChange: '+18%',
    clickChange: '+22%',
    followerChange: '+25%',
    chartViews: [8, 13, 17, 15, 20, 21, 18, 23, 24, 29],
    chartClicks: [5, 8, 10, 8, 12, 14, 12, 16, 17, 19],
  },
  batel: {
    views: '31.4k',
    clicks: '2.2k',
    followers: '612',
    viewChange: '+21%',
    clickChange: '+25%',
    followerChange: '+25%',
    chartViews: [5, 9, 12, 11, 15, 17, 14, 19, 21, 25],
    chartClicks: [3, 5, 8, 6, 10, 12, 10, 14, 15, 17],
  },
  capao: {
    views: '16.8k',
    clicks: '900',
    followers: '612',
    viewChange: '+12%',
    clickChange: '+15%',
    followerChange: '+25%',
    chartViews: [3, 5, 7, 6, 8, 9, 7, 10, 11, 13],
    chartClicks: [1, 3, 4, 3, 5, 6, 5, 7, 8, 9],
  },
}

export default function OverviewTab({
  location,
  period,
}: OverviewTabProps) {
  const data = LOCATION_DATA[location as keyof typeof LOCATION_DATA] ?? LOCATION_DATA.all

  const featuredCampaign = {
    title: 'Promoção de Carnes',
    type: 'Ads' as const,
    date: '12 de Jul',
    image: 'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400',
    status: 'Ativa' as const,
    views: '32.5k',
    clicks: '2.1k',
    followers: '120',
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <img
          src="https://i.pravatar.cc/150?img=12"
          alt="Açougue do Zé"
          className="h-14 w-14 rounded-full border border-gray-100 object-cover"
        />

        <div className="min-w-0">
          <h2 className="font-bold text-gray-900">Açougue do Zé</h2>
          <p className="text-xs text-gray-500">
            Seu bairro, nossa carne!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <MetricCard
          label="Visualizações"
          value={data.views}
          change={data.viewChange}
          icon={Eye}
        />
        <MetricCard
          label="Cliques"
          value={data.clicks}
          change={data.clickChange}
          icon={MousePointerClick}
        />
        <MetricCard
          label="Seguidores"
          value={data.followers}
          change={data.followerChange}
          icon={Users}
        />
      </div>

      <AnalyticsChart
        title={`Desempenho dos últimos ${period} dias`}
        labels={['05/07', '08/07', '15/07', '22/07']}
        primaryData={data.chartViews}
        secondaryData={data.chartClicks}
        maxValue={30}
      />

      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-gray-900">
            Principais conteúdos
          </h3>

          <button
            type="button"
            className="flex items-center gap-1 text-xs font-semibold text-blue-600"
          >
            Ver todos <ArrowRight size={14}/>
          </button>
        </div>

        <CampaignCard {...featuredCampaign} />
      </section>

      <div className="flex items-center gap-3 rounded-2xl border border-yellow-100 bg-yellow-50 p-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-yellow-100">
          <Lightbulb size={22} className="text-yellow-600"/>
        </span>

        <p className="text-xs leading-relaxed text-gray-700">
          Suas visualizações aumentaram
          <strong> {data.viewChange} </strong>
          em relação ao período anterior.
        </p>
      </div>
    </div>
  )
}
