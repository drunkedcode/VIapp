
import { useState } from 'react'
import { BadgeCheck, Heart, MapPin, Star } from 'lucide-react'

interface Business {
  id: string
  name: string
  category: string
  description: string
  image: string
  neighborhood: string
  rating: number
  reviews: number
  distance: number
  verified: boolean
}

interface BusinessCardProps {
  business: Business
}

export default function BusinessCard({ business }: BusinessCardProps) {
  const [favorite, setFavorite] = useState(false)

  return (
    <article className="flex gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
      <img
        src={business.image}
        alt={business.name}
        loading="lazy"
        className="h-24 w-24 shrink-0 rounded-lg object-cover"
      />

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <h3 className="truncate text-sm font-bold text-gray-900">
                {business.name}
              </h3>

              {business.verified && (
                <BadgeCheck
                  size={15}
                  className="shrink-0 text-blue-500"
                />
              )}
            </div>

            <p className="mt-0.5 text-xs text-gray-500">
              {business.category}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setFavorite(!favorite)}
            aria-label={favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
            className="shrink-0 text-gray-400 transition hover:text-red-500"
          >
            <Heart
              size={19}
              className={favorite ? 'fill-red-500 text-red-500' : ''}
            />
          </button>
        </div>

        <p className="mt-1 line-clamp-2 text-xs text-gray-600">
          {business.description}
        </p>

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-gray-500">
          <span className="flex items-center gap-1">
            <Star size={12} className="fill-yellow-400 text-yellow-400" />
            <strong className="text-gray-800">{business.rating}</strong>
            ({business.reviews})
          </span>

          <span className="flex items-center gap-1">
            <MapPin size={12} />
            {business.neighborhood}
          </span>

          <span>{business.distance.toFixed(1)} km</span>
        </div>
      </div>
    </article>
  )
}
