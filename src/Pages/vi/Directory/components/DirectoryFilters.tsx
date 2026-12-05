
import { useState } from 'react'
import { ChevronDown, SlidersHorizontal } from 'lucide-react'

interface DirectoryFiltersProps {
  sort: string
  maxDistance: string
  minRating: string
  onSortChange: (value: string) => void
  onDistanceChange: (value: string) => void
  onRatingChange: (value: string) => void
  onClear: () => void
}

export default function DirectoryFilters({
  sort,
  maxDistance,
  minRating,
  onSortChange,
  onDistanceChange,
  onRatingChange,
  onClear,
}: DirectoryFiltersProps) {
  const [open, setOpen] = useState(false)

  const hasFilters =
    sort !== 'relevance' ||
    maxDistance !== 'all' ||
    minRating !== 'all'

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 text-sm font-semibold text-gray-700"
      >
        <SlidersHorizontal size={17} />
        Filtros
        {hasFilters && (
          <span className="h-2 w-2 rounded-full bg-yellow-400" />
        )}
        <ChevronDown
          size={16}
          className={`transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="mt-3 space-y-4 rounded-xl border border-gray-200 bg-white p-4">
          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-600">
              Ordenar por
            </label>
            <select
              value={sort}
              onChange={(event) => onSortChange(event.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none"
            >
              <option value="relevance">Relevância</option>
              <option value="distance">Menor distância</option>
              <option value="rating">Melhor avaliação</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-600">
              Distância máxima
            </label>
            <select
              value={maxDistance}
              onChange={(event) => onDistanceChange(event.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none"
            >
              <option value="all">Qualquer distância</option>
              <option value="1">Até 1 km</option>
              <option value="3">Até 3 km</option>
              <option value="5">Até 5 km</option>
              <option value="10">Até 10 km</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-gray-600">
              Avaliação mínima
            </label>
            <select
              value={minRating}
              onChange={(event) => onRatingChange(event.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none"
            >
              <option value="all">Todas</option>
              <option value="3">3 estrelas ou mais</option>
              <option value="4">4 estrelas ou mais</option>
              <option value="4.5">4.5 estrelas ou mais</option>
            </select>
          </div>

          <div className="flex items-center justify-between border-t border-gray-100 pt-3">
            <button
              type="button"
              onClick={onClear}
              className="text-xs font-semibold text-gray-500"
            >
              Limpar filtros
            </button>

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-lg bg-yellow-400 px-5 py-2 text-xs font-bold text-gray-950"
            >
              Aplicar
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
