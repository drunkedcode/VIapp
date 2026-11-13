
import { useState } from 'react'
import {
  CalendarDays,
  MapPin,
  Share2,
  Heart,
  ArrowUpRight,
  Megaphone,
} from 'lucide-react'

interface Notice {
  id: string
  kind: 'notice' | 'event'
  source: {
    name: string
    logo?: string
    verified?: boolean
  }
  title: string
  description: string
  image?: string
  publishedAt: string
  date?: string
  time?: string
  location?: string
  likes: number
  actionLabel?: string
  actionUrl?: string
}

interface NoticeCardProps {
  notice: Notice
}

export default function NoticeCard({ notice }: NoticeCardProps) {
  const [liked, setLiked] = useState(false)

  const isEvent = notice.kind === 'event'

  const handleShare = async () => {
    const url = notice.actionUrl || window.location.href

    if (navigator.share) {
      await navigator.share({
        title: notice.title,
        text: notice.description,
        url,
      })
      return
    }

    await navigator.clipboard.writeText(url)
  }

  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="flex items-center gap-3 px-3 pt-3">
        {notice.source.logo ? (
          <img
            src={notice.source.logo}
            alt={notice.source.name}
            className="h-10 w-10 rounded-xl border border-gray-100 object-cover"
          />
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-100 text-yellow-700">
            <Megaphone size={20} />
          </div>
        )}

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-gray-900">
            {notice.source.name}
          </p>
          <p className="text-xs text-gray-500">
            {notice.publishedAt}
          </p>
        </div>

        <span
          className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
            isEvent
              ? 'bg-purple-100 text-purple-700'
              : 'bg-blue-100 text-blue-700'
          }`}
        >
          {isEvent ? 'Evento' : 'Aviso'}
        </span>
      </div>

      {notice.image && (
        <img
          src={notice.image}
          alt={notice.title}
          className="mt-3 max-h-[340px] w-full object-cover"
          loading="lazy"
        />
      )}

      <div className="space-y-3 p-3">
        <div>
          <h3 className="text-base font-bold text-gray-900">
            {notice.title}
          </h3>

          <p className="mt-1 text-sm leading-relaxed text-gray-600">
            {notice.description}
          </p>
        </div>

        {(notice.date || notice.time || notice.location) && (
          <div className="space-y-2 rounded-xl bg-gray-50 p-3">
            {(notice.date || notice.time) && (
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <CalendarDays size={17} className="shrink-0 text-gray-500" />
                <span>
                  {notice.date}
                  {notice.time && ` · ${notice.time}`}
                </span>
              </div>
            )}

            {notice.location && (
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <MapPin size={17} className="shrink-0 text-gray-500" />
                <span>{notice.location}</span>
              </div>
            )}
          </div>
        )}

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setLiked((value) => !value)}
            aria-label={liked ? 'Descurtir publicação' : 'Curtir publicação'}
            aria-pressed={liked}
            className={`flex items-center gap-1.5 text-sm ${
              liked ? 'text-red-500' : 'text-gray-600'
            }`}
          >
            <Heart size={19} fill={liked ? 'currentColor' : 'none'} />
            {notice.likes + (liked ? 1 : 0)}
          </button>

          <button
            type="button"
            onClick={handleShare}
            aria-label="Compartilhar publicação"
            className="p-1 text-gray-600"
          >
            <Share2 size={18} />
          </button>

          {notice.actionUrl && (
            <a
              href={notice.actionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto flex items-center gap-2 rounded-xl bg-yellow-400 px-4 py-2.5 text-sm font-bold text-gray-950 hover:bg-yellow-300"
            >
              {notice.actionLabel || 'Saiba mais'}
              <ArrowUpRight size={17} />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
