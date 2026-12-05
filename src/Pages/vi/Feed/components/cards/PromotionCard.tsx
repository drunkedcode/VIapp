
import { useState } from 'react'
import {
  Heart,
  Share2,
  Clock3,
  MapPin,
  BadgeCheck,
  ArrowUpRight,
} from 'lucide-react'

interface Promotion {
  id: string
  business: {
    name: string
    logo: string
    neighborhood?: string
    verified?: boolean
  }
  title: string
  description: string
  image: string
  discount: string
  validUntil: string
  likes: number
  actionLabel?: string
  actionUrl?: string
}

interface PromotionCardProps {
  promotion: Promotion
}

export default function PromotionCard({ promotion }: PromotionCardProps) {
  const [liked, setLiked] = useState(false)
  const [following, setFollowing] = useState(false)

  const handleShare = async () => {
    const url = promotion.actionUrl || window.location.href

    if (navigator.share) {
      await navigator.share({
        title: promotion.title,
        text: promotion.description,
        url,
      })
      return
    }

    await navigator.clipboard.writeText(url)
  }

  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="flex items-center gap-3 px-3 py-3">
        <img
          src={promotion.business.logo}
          alt={promotion.business.name}
          className="h-10 w-10 rounded-xl border border-gray-100 object-cover"
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1">
            <h3 className="truncate text-sm font-semibold text-gray-900">
              {promotion.business.name}
            </h3>

            {promotion.business.verified && (
              <BadgeCheck
                size={15}
                className="shrink-0 text-blue-500"
                fill="currentColor"
                stroke="white"
              />
            )}
          </div>

          {promotion.business.neighborhood && (
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <MapPin size={12} />
              {promotion.business.neighborhood}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => setFollowing((value) => !value)}
          aria-pressed={following}
          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
            following
              ? 'bg-gray-100 text-gray-700'
              : 'bg-yellow-400 text-gray-950'
          }`}
        >
          {following ? 'Seguindo' : 'Seguir'}
        </button>
      </div>

      <div className="relative">
        <img
          src={promotion.image}
          alt={promotion.title}
          className="max-h-[380px] w-full object-cover"
          loading="lazy"
        />

        <div className="absolute left-3 top-3 rounded-lg bg-yellow-400 px-3 py-2 text-center text-gray-950 shadow-md">
          <span className="block text-[10px] font-bold uppercase tracking-wider">
            Oferta
          </span>
          <strong className="block text-xl font-black leading-none">
            {promotion.discount}
          </strong>
        </div>
      </div>

      <div className="space-y-3 p-3">
        <div>
          <h3 className="text-base font-bold text-gray-900">
            {promotion.title}
          </h3>

          <p className="mt-1 text-sm leading-relaxed text-gray-600">
            {promotion.description}
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-gray-500">
          <Clock3 size={14} />
          Válido até {promotion.validUntil}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setLiked((value) => !value)}
            aria-label={liked ? 'Descurtir oferta' : 'Curtir oferta'}
            aria-pressed={liked}
            className={`flex items-center gap-1.5 text-sm ${
              liked ? 'text-red-500' : 'text-gray-600'
            }`}
          >
            <Heart size={19} fill={liked ? 'currentColor' : 'none'} />
            {promotion.likes + (liked ? 1 : 0)}
          </button>

          <button
            type="button"
            onClick={handleShare}
            aria-label="Compartilhar oferta"
            className="p-1 text-gray-600"
          >
            <Share2 size={18} />
          </button>

          <a
            href={promotion.actionUrl || '#'}
            target={promotion.actionUrl ? '_blank' : undefined}
            rel={promotion.actionUrl ? 'noopener noreferrer' : undefined}
            onClick={(event) => {
              if (!promotion.actionUrl) event.preventDefault()
            }}
            className="ml-auto flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-4 py-2.5 text-sm font-bold text-gray-950 transition hover:bg-yellow-300"
          >
            {promotion.actionLabel || 'Ver oferta'}
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </article>
  )
}
