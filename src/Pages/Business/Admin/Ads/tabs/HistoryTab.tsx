
import { useState } from 'react'
import {
  Newspaper,
  Film,
  RotateCcw,
  CalendarDays,
  Eye,
  CheckCircle2,
  Clock3,
  Search,
} from 'lucide-react'

type PublicationType = 'mural' | 'reels'
type PublicationStatus = 'published' | 'rejected' | 'expired'

interface Publication {
  id: string
  title: string
  type: PublicationType
  status: PublicationStatus
  date: string
  views: number
}

const MOCK_HISTORY: Publication[] = [
  {
    id: '1',
    title: 'Promoção de fim de semana',
    type: 'mural',
    status: 'expired',
    date: '10/11/2026',
    views: 1250,
  },
  {
    id: '2',
    title: 'Conheça nossos produtos',
    type: 'reels',
    status: 'expired',
    date: '08/11/2026',
    views: 2340,
  },
  {
    id: '3',
    title: 'Oferta especial',
    type: 'mural',
    status: 'rejected',
    date: '05/11/2026',
    views: 0,
  },
  {
    id: '4',
    title: 'Novidades da loja',
    type: 'reels',
    status: 'expired',
    date: '02/11/2026',
    views: 1890,
  },
]

const STATUS_CONFIG = {
  published: {
    label: 'Publicada',
    icon: CheckCircle2,
    className: 'bg-green-100 text-green-700',
  },
  rejected: {
    label: 'Rejeitada',
    icon: Clock3,
    className: 'bg-red-100 text-red-700',
  },
  expired: {
    label: 'Encerrada',
    icon: CalendarDays,
    className: 'bg-gray-100 text-gray-600',
  },
}

export default function HistoryTab() {
  const [publications] = useState<Publication[]>(MOCK_HISTORY)
  const [filter, setFilter] = useState<'all' | PublicationType>('all')
  const [search, setSearch] = useState('')

  const filteredPublications = publications.filter((publication) => {
    const matchesType = filter === 'all' || publication.type === filter
    const matchesSearch = publication.title
      .toLowerCase()
      .includes(search.toLowerCase())

    return matchesType && matchesSearch
  })

  const handleRepublish = (publication: Publication) => {
    console.log('Solicitar republicação:', publication.id)
  }

  return (
    <div className="flex flex-col gap-4 px-4 pb-6">
      {/* Cabeçalho */}
      <div>
        <h2 className="text-lg font-bold text-gray-900">
          Histórico de publicações
        </h2>
        <p className="text-sm text-gray-500">
          Consulte e reutilize suas publicações anteriores.
        </p>
      </div>

      {/* Pesquisa */}
      <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2.5">
        <Search size={18} className="text-gray-400" />
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Buscar publicação..."
          className="w-full bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
        />
      </div>

      {/* Filtros */}
      <div className="flex gap-2">
        {[
          { key: 'all', label: 'Todas' },
          { key: 'mural', label: 'Mural' },
          { key: 'reels', label: 'Reels' },
        ].map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setFilter(item.key as typeof filter)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              filter === item.key
                ? 'bg-yellow-400 text-black'
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Publicações */}
      <div className="flex flex-col gap-3">
        {filteredPublications.length === 0 && (
          <div className="rounded-xl border border-dashed border-gray-300 p-8 text-center">
            <p className="text-sm text-gray-500">
              Nenhuma publicação encontrada.
            </p>
          </div>
        )}

        {filteredPublications.map((publication) => {
          const status = STATUS_CONFIG[publication.status]
          const StatusIcon = status.icon
          const isMural = publication.type === 'mural'

          return (
            <article
              key={publication.id}
              className="rounded-2xl border border-gray-200 bg-white p-4"
            >
              <div className="flex items-start gap-3">
                <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-yellow-100 text-yellow-700">
                  {isMural ? (
                    <Newspaper size={22} />
                  ) : (
                    <Film size={22} />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-gray-900">
                    {publication.title}
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    {isMural ? 'Mural' : 'Reels'} · {publication.date}
                  </p>
                </div>

                <span
                  className={`flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-xs font-bold ${status.className}`}
                >
                  <StatusIcon size={12} />
                  {status.label}
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
                <span className="flex items-center gap-1.5 text-sm text-gray-500">
                  <Eye size={16} />
                  {publication.views} visualizações
                </span>

                <button
                  type="button"
                  onClick={() => handleRepublish(publication)}
                  disabled={publication.status === 'rejected'}
                  className="flex items-center gap-2 rounded-lg bg-yellow-400 px-3 py-2 text-xs font-bold text-black transition-transform active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <RotateCcw size={14} />
                  Republicar
                </button>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
