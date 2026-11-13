
import { MapPin, MessageCircle, Tag, HandHeart, BriefcaseBusiness } from 'lucide-react'

export interface Opportunity {
  id: string
  type: 'request' | 'offer'
  title: string
  description: string
  category: string
  neighborhood: string
  priceLabel: string
  author: string
  createdAt: string
  photoName?: string
}

interface OpportunityCardProps {
  opportunity: Opportunity
  onInterest: (opportunity: Opportunity) => void
}

export default function OpportunityCard({
  opportunity,
  onInterest,
}: OpportunityCardProps) {
  const isRequest = opportunity.type === 'request'

  return (
    <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center justify-between gap-3 px-4 pt-4">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${
            isRequest
              ? 'bg-amber-100 text-amber-800'
              : 'bg-emerald-100 text-emerald-800'
          }`}
        >
          {isRequest ? (
            <HandHeart size={14} />
          ) : (
            <BriefcaseBusiness size={14} />
          )}
          {isRequest ? 'Pedido' : 'Oferta'}
        </span>

        <span className="text-xs text-gray-400">{opportunity.createdAt}</span>
      </div>

      <div className="px-4 pb-4 pt-3">
        <div className="mb-2 flex items-start justify-between gap-3">
          <h3 className="text-base font-bold leading-snug text-gray-900">
            {opportunity.title}
          </h3>
          <span className="shrink-0 rounded-lg bg-gray-100 px-2.5 py-1 text-xs font-bold text-gray-800">
            {opportunity.priceLabel}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-gray-600">
          {opportunity.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-500">
          <span className="inline-flex items-center gap-1">
            <Tag size={14} />
            {opportunity.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <MapPin size={14} />
            {opportunity.neighborhood}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
          <div className="min-w-0">
            <p className="text-xs text-gray-400">Publicado por</p>
            <p className="truncate text-sm font-semibold text-gray-800">
              {opportunity.author}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onInterest(opportunity)}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-yellow-400 px-4 py-2.5 text-xs font-bold text-gray-950 transition hover:bg-yellow-300"
          >
            <MessageCircle size={15} />
            Tenho interesse
          </button>
        </div>
      </div>
    </article>
  )
}
