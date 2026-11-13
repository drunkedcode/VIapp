
import { Heart, ChevronRight, MapPin } from 'lucide-react'

interface FavoriteBusiness {
  id: string
  name: string
  category: string
  neighborhood: string
  distance: number
  image: string
}

interface FavoriteBusinessCardProps {
  business: FavoriteBusiness
  onRemove: (id: string) => void
  onOpen: (business: FavoriteBusiness) => void
}

export default function FavoriteBusinessCard({
  business,
  onRemove,
  onOpen,
}: FavoriteBusinessCardProps) {
  return (
    <article className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
      <button
        type="button"
        onClick={() => onRemove(business.id)}
        aria-label={`Remover ${business.name} dos favoritos`}
        className="shrink-0 text-red-500 transition hover:scale-110"
      >
        <Heart size={19} fill="currentColor" />
      </button>

      <button
        type="button"
        onClick={() => onOpen(business)}
        className="flex min-w-0 flex-1 items-center gap-3 text-left"
      >
        <img
          src={business.image}
          alt={business.name}
          loading="lazy"
          className="h-14 w-14 shrink-0 rounded-lg object-cover"
        />

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-bold text-gray-900">
            {business.name}
          </h3>

          <p className="mt-0.5 truncate text-xs text-gray-500">
            {business.category}
          </p>

          <div className="mt-1 flex items-center gap-1 text-[11px] text-gray-400">
            <MapPin size={11} />
            <span className="truncate">
              {business.neighborhood} · {business.distance.toFixed(1)} km
            </span>
          </div>
        </div>

        <ChevronRight
          size={19}
          className="shrink-0 text-gray-400"
        />
      </button>
    </article>
  )
}
