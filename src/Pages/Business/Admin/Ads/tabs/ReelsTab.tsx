
import { useState } from 'react'
import {
  Plus,
  Play,
  Clock3,
  CheckCircle2,
  XCircle,
  Eye,
  Heart,
  MoreVertical,
  Video,
} from 'lucide-react'

type ReelStatus = 'standby' | 'approved' | 'rejected'

interface Reel {
  id: string
  title: string
  description: string
  date: string
  duration: string
  status: ReelStatus
  views: number
  likes: number
  rejectionReason?: string
}

const MOCK_REELS: Reel[] = [
  {
    id: '1',
    title: 'Conheça nossos produtos',
    description: 'Um pouco do que temos para você!',
    date: '20/11/2026',
    duration: '00:28',
    status: 'approved',
    views: 2340,
    likes: 186,
  },
  {
    id: '2',
    title: 'Novidades da semana',
    description: 'Confira o que acabou de chegar.',
    date: '22/11/2026',
    duration: '00:35',
    status: 'standby',
    views: 0,
    likes: 0,
  },
  {
    id: '3',
    title: 'Promoção especial',
    description: 'Uma oferta imperdível para o bairro.',
    date: '18/11/2026',
    duration: '00:19',
    status: 'rejected',
    views: 0,
    likes: 0,
    rejectionReason: 'O vídeo não atende às regras de publicação.',
  },
]

const STATUS_CONFIG = {
  standby: {
    label: 'Em análise',
    icon: Clock3,
    className: 'bg-amber-100 text-amber-700',
  },
  approved: {
    label: 'Aprovado',
    icon: CheckCircle2,
    className: 'bg-green-100 text-green-700',
  },
  rejected: {
    label: 'Rejeitado',
    icon: XCircle,
    className: 'bg-red-100 text-red-700',
  },
}

export default function ReelsTab() {
  const [reels] = useState<Reel[]>(MOCK_REELS)

  const approved = reels.filter((reel) => reel.status === 'approved').length
  const standby = reels.filter((reel) => reel.status === 'standby').length

  return (
    <div className="flex flex-col gap-4 px-4 pb-6">
      {/* Cabeçalho */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Meus Reels
          </h2>
          <p className="text-sm text-gray-500">
            Vídeos do seu negócio no VI.
          </p>
        </div>

        <button
          type="button"
          className="flex shrink-0 items-center gap-2 rounded-xl bg-yellow-400 px-3 py-2.5 text-sm font-bold text-black active:scale-95"
        >
          <Plus size={18} />
          Enviar vídeo
        </button>
      </div>

      {/* Resumo */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-gray-200 bg-white p-3">
          <p className="text-xs text-gray-500">Publicados</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">
            {approved}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-3">
          <p className="text-xs text-gray-500">Em análise</p>
          <p className="mt-1 text-2xl font-bold text-amber-600">
            {standby}
          </p>
        </div>
      </div>

      {/* Lista */}
      <div className="flex flex-col gap-3">
        <h3 className="font-bold text-gray-900">
          Meus vídeos
        </h3>

        {reels.map((reel) => {
          const status = STATUS_CONFIG[reel.status]
          const StatusIcon = status.icon

          return (
            <article
              key={reel.id}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
            >
              <div className="relative flex h-48 items-center justify-center bg-gray-900">
                <Video size={38} className="text-gray-500" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="grid size-12 place-items-center rounded-full bg-black/50 text-white">
                    <Play size={23} fill="currentColor" />
                  </span>
                </div>

                <span className="absolute bottom-3 right-3 rounded-md bg-black/70 px-2 py-1 text-xs font-semibold text-white">
                  {reel.duration}
                </span>
              </div>

              <div className="flex flex-col gap-3 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h4 className="font-bold text-gray-900">
                      {reel.title}
                    </h4>
                    <p className="mt-1 text-sm text-gray-500">
                      {reel.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-label="Mais opções"
                    className="shrink-0 rounded-lg p-1 text-gray-500"
                  >
                    <MoreVertical size={20} />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-gray-400">
                    Enviado em {reel.date}
                  </span>

                  <span
                    className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${status.className}`}
                  >
                    <StatusIcon size={13} />
                    {status.label}
                  </span>
                </div>

                {reel.status === 'rejected' && reel.rejectionReason && (
                  <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                    <strong>Motivo da rejeição</strong>
                    <p className="mt-1">{reel.rejectionReason}</p>
                  </div>
                )}

                {reel.status === 'approved' && (
                  <div className="flex items-center gap-5 border-t border-gray-100 pt-3 text-sm text-gray-500">
                    <span className="flex items-center gap-1.5">
                      <Eye size={16} />
                      {reel.views}
                    </span>

                    <span className="flex items-center gap-1.5">
                      <Heart size={16} />
                      {reel.likes}
                    </span>
                  </div>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
