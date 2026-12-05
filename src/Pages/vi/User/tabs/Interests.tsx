
import { useState } from 'react'
import { Heart, Store, Tag, MapPin } from 'lucide-react'

interface FollowedBusiness {
  id: string
  name: string
  category: string
  neighborhood: string
  image: string
}

const MOCK_FOLLOWED_BUSINESSES: FollowedBusiness[] = [
  {
    id: '1',
    name: 'Mercado do Bairro',
    category: 'Mercado',
    neighborhood: 'Zumbi dos Palmares',
    image: '',
  },
  {
    id: '2',
    name: 'Studio Beleza',
    category: 'Beleza',
    neighborhood: 'São José',
    image: '',
  },
  {
    id: '3',
    name: 'Pizzaria Sabor',
    category: 'Alimentação',
    neighborhood: 'Zumbi dos Palmares',
    image: '',
  },
]

const MOCK_CATEGORIES = [
  'Alimentação',
  'Beleza',
  'Saúde',
  'Comércio',
  'Serviços',
]

export default function Interests() {
  const [businesses, setBusinesses] = useState(MOCK_FOLLOWED_BUSINESSES)
  const [categories] = useState(MOCK_CATEGORIES)

  const handleUnfollow = (id: string) => {
    setBusinesses((current) =>
      current.filter((business) => business.id !== id),
    )
  }

  return (
    <div className="space-y-5 px-4 pb-6">
      <section>
        <div className="mb-3">
          <h2 className="text-base font-bold text-gray-900">
            Negócios que você acompanha
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Veja os negócios dos quais deseja receber novidades.
          </p>
        </div>

        {businesses.length > 0 ? (
          <div className="space-y-3">
            {businesses.map((business) => (
              <article
                key={business.id}
                className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-3"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-yellow-100 text-gray-700">
                  {business.image ? (
                    <img
                      src={business.image}
                      alt={business.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <Store size={21} />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-bold text-gray-900">
                    {business.name}
                  </h3>

                  <p className="mt-0.5 text-xs text-gray-500">
                    {business.category}
                  </p>

                  <span className="mt-1 inline-flex items-center gap-1 text-xs text-gray-400">
                    <MapPin size={12} />
                    {business.neighborhood}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleUnfollow(business.id)}
                  aria-label={`Deixar de seguir ${business.name}`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-rose-500 transition hover:bg-rose-50"
                >
                  <Heart size={20} fill="currentColor" />
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-8 text-center">
            <Store size={30} className="mx-auto text-gray-300" />
            <h3 className="mt-3 text-sm font-bold text-gray-800">
              Você ainda não segue nenhum negócio
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              Explore o diretório e acompanhe seus negócios favoritos.
            </p>
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-gray-200 bg-white p-4">
        <div className="flex items-center gap-2">
          <Tag size={18} className="text-gray-500" />
          <h2 className="text-base font-bold text-gray-900">
            Categorias de interesse
          </h2>
        </div>

        <p className="mt-1 text-xs text-gray-500">
          Categorias que você gostaria de acompanhar na VI.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((category) => (
            <span
              key={category}
              className="rounded-full border border-yellow-200 bg-yellow-50 px-3 py-2 text-xs font-semibold text-gray-700"
            >
              {category}
            </span>
          ))}
        </div>
      </section>
    </div>
  )
}
