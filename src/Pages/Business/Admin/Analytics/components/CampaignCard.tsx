
import { Eye, MousePointerClick, Users, ChevronRight } from 'lucide-react'

interface CampaignCardProps {
  title: string
  type: 'Reel' | 'Ads'
  date: string
  image: string
  status: 'Ativa' | 'Finalizada' | 'Pendente'
  views: string
  clicks: string
  followers: string
}

export default function CampaignCard({
  title,
  type,
  date,
  image,
  status,
  views,
  clicks,
  followers,
}: CampaignCardProps) {
  const statusStyles = {
    Ativa: 'bg-green-100 text-green-700',
    Finalizada: 'bg-gray-100 text-gray-600',
    Pendente: 'bg-yellow-100 text-yellow-700',
  }

  return (
    <article className="rounded-2xl border border-gray-100 bg-white p-3 shadow-sm">
      <div className="flex items-center gap-3">
        <img
          src={image}
          alt=""
          className="h-20 w-20 shrink-0 rounded-xl object-cover"
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="line-clamp-2 text-sm font-bold text-gray-900">
              {title}
            </h3>

            <span className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-bold ${statusStyles[status]}`}>
              {status}
            </span>
          </div>

          <p className="mt-1 text-xs text-gray-500">
            {type} · {date}
          </p>
        </div>

        <ChevronRight size={19} className="shrink-0 text-gray-400" />
      </div>

      <div className="mt-3 grid grid-cols-3 divide-x divide-gray-100 border-t border-gray-100 pt-3">
        <div className="flex flex-col items-center gap-1 px-1">
          <Eye size={17} className="text-slate-800"/>
          <strong className="text-sm text-gray-900">{views}</strong>
          <span className="text-[10px] text-gray-500">Visualizações</span>
        </div>

        <div className="flex flex-col items-center gap-1 px-1">
          <MousePointerClick size={17} className="text-slate-800"/>
          <strong className="text-sm text-gray-900">{clicks}</strong>
          <span className="text-[10px] text-gray-500">Cliques</span>
        </div>

        <div className="flex flex-col items-center gap-1 px-1">
          <Users size={17} className="text-slate-800"/>
          <strong className="text-sm text-gray-900">{followers}</strong>
          <span className="text-[10px] text-gray-500">Novos seguidores</span>
        </div>
      </div>
    </article>
  )
}
