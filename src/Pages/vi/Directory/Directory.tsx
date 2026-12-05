
import { useMemo, useState } from 'react'
import BusinessCard from './components/BusinessCard'
import DirectorySearch from './components/DirectorySearch'
import DirectoryFilters from './components/DirectoryFilters'
import DirectoryEmpty from './components/DirectoryEmpty'
import FilterChips, {
  type FilterOption,
} from '@/Shared/ui/filters/FilterChips'

const CATEGORIES: FilterOption[] = [
  { value: 'all', label: 'Todos' },
  { value: 'Alimentação', label: 'Alimentação' },
  { value: 'Beleza', label: 'Beleza' },
  { value: 'Saúde', label: 'Saúde' },
  { value: 'Serviços', label: 'Serviços' },
  { value: 'Comércio', label: 'Comércio' },
]

const MOCK_BUSINESSES = [
  {
    id: '1',
    name: 'Mercado do Bairro',
    category: 'Alimentação',
    description: 'Tudo o que você precisa para o dia a dia.',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600',
    neighborhood: 'Centro',
    rating: 4.8,
    reviews: 124,
    distance: 0.8,
    verified: true,
  },
  {
    id: '2',
    name: 'Studio Beleza',
    category: 'Beleza',
    description: 'Cuidados, beleza e autoestima em um só lugar.',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600',
    neighborhood: 'Zumbi dos Palmares',
    rating: 4.9,
    reviews: 86,
    distance: 1.2,
    verified: true,
  },
  {
    id: '3',
    name: 'Oficina do João',
    category: 'Serviços',
    description: 'Manutenção e serviços automotivos.',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600',
    neighborhood: 'Centro',
    rating: 4.6,
    reviews: 52,
    distance: 2.4,
    verified: false,
  },
  {
    id: '4',
    name: 'Pizzaria Sabor',
    category: 'Alimentação',
    description: 'Pizzas artesanais feitas com ingredientes selecionados.',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600',
    neighborhood: 'Zumbi dos Palmares',
    rating: 4.7,
    reviews: 98,
    distance: 1.5,
    verified: true,
  },
  {
    id: '5',
    name: 'Farmácia Popular',
    category: 'Saúde',
    description: 'Medicamentos e cuidados para sua saúde.',
    image: 'https://images.unsplash.com/photo-1576602976047-174e57a47881?w=600',
    neighborhood: 'Centro',
    rating: 4.5,
    reviews: 43,
    distance: 3.1,
    verified: false,
  },
]

export default function Directory() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('relevance')
  const [maxDistance, setMaxDistance] = useState('all')
  const [minRating, setMinRating] = useState('all')

  const businesses = useMemo(() => {
    return MOCK_BUSINESSES
      .filter((business) => {
        const searchTerm = search.toLowerCase().trim()

        const matchesSearch =
          !searchTerm ||
          business.name.toLowerCase().includes(searchTerm) ||
          business.category.toLowerCase().includes(searchTerm) ||
          business.description.toLowerCase().includes(searchTerm)

        const matchesCategory =
          category === 'all' || business.category === category

        const matchesDistance =
          maxDistance === 'all' ||
          business.distance <= Number(maxDistance)

        const matchesRating =
          minRating === 'all' ||
          business.rating >= Number(minRating)

        return (
          matchesSearch &&
          matchesCategory &&
          matchesDistance &&
          matchesRating
        )
      })
      .sort((a, b) => {
        if (sort === 'distance') return a.distance - b.distance
        if (sort === 'rating') return b.rating - a.rating
        return 0
      })
  }, [search, category, sort, maxDistance, minRating])

  const clearFilters = () => {
    setSearch('')
    setCategory('all')
    setSort('relevance')
    setMaxDistance('all')
    setMinRating('all')
  }

  return (
    <section className="container section">
      <div className="mb-5">
        <h1 className="text-xl font-bold text-gray-900">
          Diretório de negócios
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Encontre os melhores negócios perto de você.
        </p>
      </div>

      <div className="space-y-4">
        <DirectorySearch
          value={search}
          onChange={setSearch}
        />

        <FilterChips
          options={CATEGORIES}
          value={category}
          onChange={setCategory}
          ariaLabel="Filtrar negócios por categoria"
        />

        <DirectoryFilters
          sort={sort}
          maxDistance={maxDistance}
          minRating={minRating}
          onSortChange={setSort}
          onDistanceChange={setMaxDistance}
          onRatingChange={setMinRating}
          onClear={clearFilters}
        />
      </div>

      <div className="mt-5 mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-gray-900">
          Negócios encontrados
        </h2>
        <span className="text-xs text-gray-500">
          {businesses.length} resultados
        </span>
      </div>

      {businesses.length > 0 ? (
        <div className="grid grid-cols-1 gap-3">
          {businesses.map((business) => (
            <BusinessCard
              key={business.id}
              business={business}
            />
          ))}
        </div>
      ) : (
        <DirectoryEmpty onClear={clearFilters} />
      )}
    </section>
  )
}
