
import { Heart, SearchX } from 'lucide-react'

interface FavoritesEmptyProps {
  hasFavorites: boolean
  onClearSearch: () => void
}

export default function FavoritesEmpty({
  hasFavorites,
  onClearSearch,
}: FavoritesEmptyProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-200 px-5 py-12 text-center">
      <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-gray-100">
        {hasFavorites ? (
          <SearchX size={25} className="text-gray-400" />
        ) : (
          <Heart size={25} className="text-gray-400" />
        )}
      </div>

      <h3 className="text-sm font-bold text-gray-800">
        {hasFavorites
          ? 'Nenhum resultado encontrado'
          : 'Você ainda não tem favoritos'}
      </h3>

      <p className="mt-1 max-w-xs text-xs text-gray-500">
        {hasFavorites
          ? 'Tente buscar por outro nome ou categoria.'
          : 'Explore o diretório e salve seus negócios favoritos para acessá-los rapidamente.'}
      </p>

      {hasFavorites && (
        <button
          type="button"
          onClick={onClearSearch}
          className="mt-4 rounded-lg bg-yellow-400 px-4 py-2 text-xs font-bold text-gray-950"
        >
          Limpar busca
        </button>
      )}
    </div>
  )
}
