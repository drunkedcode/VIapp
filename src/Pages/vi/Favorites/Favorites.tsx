
import { useMemo, useState, type ComponentProps } from 'react'
import { Search, X } from 'lucide-react'
import FavoriteBusinessCard from './components/FavoriteBusinessCard'
import FavoritesEmpty from './components/FavoritesEmpty'

const MOCK_FAVORITES = [
  {
    id: '1',
    name: 'Padaria do Zé',
    category: 'Comércio',
    neighborhood: 'Centro',
    distance: 1.2,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400',
  },
  {
    id: '2',
    name: 'Bar do João',
    category: 'Alimentação',
    neighborhood: 'Zumbi dos Palmares',
    distance: 1.5,
    image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400',
  },
  {
    id: '3',
    name: 'Dona Flor',
    category: 'Flores',
    neighborhood: 'Centro',
    distance: 1.8,
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400',
  },
  {
    id: '4',
    name: 'Studio Beleza',
    category: 'Beleza',
    neighborhood: 'Centro',
    distance: 2.1,
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400',
  },
]

type FavoriteBusiness = ComponentProps<
  typeof FavoriteBusinessCard
>['business']

export default function Favorites() {
  const [favorites, setFavorites] = useState<FavoriteBusiness[]>(MOCK_FAVORITES)
  const [search, setSearch] = useState('')

  const filteredFavorites = useMemo(() => {
    const term = search.trim().toLowerCase()

    if (!term) return favorites

    return favorites.filter((business) =>
      [
        business.name,
        business.category,
        business.neighborhood,
      ].some((value) => value.toLowerCase().includes(term))
    )
  }, [favorites, search])

  const handleRemoveFavorite = (id: string) => {
    setFavorites((current) =>
      current.filter((business) => business.id !== id)
    )
  }

  const handleOpenBusiness = (business: FavoriteBusiness) => {
    // Aquí conectaremos la navegación al perfil del negocio.
    console.log('Abrir negócio:', business.id)
  }

  return (
    <section className="container section">
      <header className="mb-5">
        <h1 className="text-xl font-bold text-gray-900">
          Favoritos
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Acesse rapidamente seus negócios favoritos.
        </p>
      </header>

      <div className="mb-5 flex h-11 items-center gap-3 rounded-xl border border-gray-200 bg-white px-3">
        <Search size={18} className="shrink-0 text-gray-400" />

        <input
          type="text"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Buscar nos favoritos..."
          className="h-full min-w-0 flex-1 bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
        />

        {search && (
          <button
            type="button"
            onClick={() => setSearch('')}
            aria-label="Limpar busca"
            className="text-gray-400 hover:text-gray-700"
          >
            <X size={17} />
          </button>
        )}
      </div>

      {filteredFavorites.length > 0 ? (
        <div className="space-y-3">
          {filteredFavorites.map((business) => (
            <FavoriteBusinessCard
              key={business.id}
              business={business}
              onRemove={handleRemoveFavorite}
              onOpen={handleOpenBusiness}
            />
          ))}
        </div>
      ) : (
        <FavoritesEmpty
          hasFavorites={favorites.length > 0}
          onClearSearch={() => setSearch('')}
        />
      )}
    </section>
  )
}
