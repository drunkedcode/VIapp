
import { Users, UserPlus, UserMinus } from 'lucide-react'

import MetricCard from '../components/MetricCard'
import AnalyticsChart from '../components/AnalyticsChart'

interface FollowersTabProps {
  location: string
  period: string
}

const FOLLOWER_DATA = {
  all: {
    total: '612',
    newFollowers: '+124',
    lost: '-28',
    totalChange: '+25%',
    newChange: '+32%',
    lostChange: '+12%',
    growth: [280, 360, 400, 460, 500, 520, 510, 550, 590, 612],
  },
  batel: {
    total: '612',
    newFollowers: '+84',
    lost: '-16',
    totalChange: '+19%',
    newChange: '+28%',
    lostChange: '+8%',
    growth: [280, 320, 350, 390, 430, 460, 450, 490, 550, 612],
  },
  capao: {
    total: '612',
    newFollowers: '+40',
    lost: '-12',
    totalChange: '+12%',
    newChange: '+18%',
    lostChange: '+5%',
    growth: [280, 300, 330, 350, 370, 390, 400, 430, 470, 500],
  },
}

export default function FollowersTab({
  location,
  period,
}: FollowersTabProps) {
  const data = FOLLOWER_DATA[location as keyof typeof FOLLOWER_DATA] ?? FOLLOWER_DATA.all

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="text-lg font-bold text-gray-900">
          Seguidores
        </h2>
        <p className="text-xs text-gray-500">
          Evolução da sua audiência na VI.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <MetricCard
          label="Seguidores atuais"
          value={data.total}
          change={data.totalChange}
          icon={Users}
        />

        <MetricCard
          label="Novos seguidores"
          value={data.newFollowers}
          change={data.newChange}
          icon={UserPlus}
        />

        <MetricCard
          label="Deixaram de seguir"
          value={data.lost}
          change={data.lostChange}
          positive={false}
          icon={UserMinus}
        />
      </div>

      <AnalyticsChart
        title={`Crescimento dos últimos ${period} dias`}
        labels={['05/07', '08/07', '15/07', '22/07']}
        primaryData={data.growth}
        primaryLabel="Seguidores"
        maxValue={700}
      />

      <section className="rounded-2xl border border-gray-100 bg-white p-4">
        <h3 className="text-sm font-bold text-gray-900">
          Seu público
        </h3>

        <div className="mt-4 flex items-center gap-5">
          <div
            className="relative h-28 w-28 shrink-0 rounded-full"
            style={{
              background: 'conic-gradient(#2563eb 0% 62%, #facc15 62% 100%)',
            }}
          >
            <div className="absolute inset-4 rounded-full bg-white" />
          </div>

          <div className="flex flex-1 flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-xs text-gray-600">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-600"/>
                Mulheres
              </span>
              <strong className="text-sm text-gray-900">62%</strong>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-xs text-gray-600">
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400"/>
                Homens
              </span>
              <strong className="text-sm text-gray-900">38%</strong>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
