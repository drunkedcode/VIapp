
import { useState, type ComponentProps } from 'react'
import { Tag, SlidersHorizontal } from 'lucide-react'

import PromotionCard from '../components/cards/PromotionCard'

type Promotion = ComponentProps<typeof PromotionCard>['promotion']

const MOCK_PROMOTIONS: Promotion[] = [
  {
    id: 'promotion-1',
    business: {
      name: 'Mercado do Bairro',
      logo: 'https://i.pravatar.cc/150?img=13',
      neighborhood: 'Centro',
      verified: true,
    },
    title: 'Desconto especial para você!',
    description:
      'Aproveite 20% de desconto em produtos selecionados. Passe em nossa loja e confira as ofertas.',
    image:
      'https://images.unsplash.com/photo-1542838132-92c53300491e?w=900',
    discount: '20%',
    validUntil: '30/11/2026',
    likes: 56,
    actionLabel: 'Ver oferta',
  },
  {
    id: 'promotion-2',
    business: {
      name: 'Cantinho da Praça',
      logo: 'https://i.pravatar.cc/150?img=32',
      neighborhood: 'Zumbi dos Palmares',
      verified: true,
    },
    title: 'Combo especial para toda família!',
    description:
      'Venha aproveitar nosso combo especial com preços imperdíveis. Uma oportunidade deliciosa para compartilhar bons momentos!',
    image:
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900',
    discount: '15%',
    validUntil: '20/11/2026',
    likes: 89,
    actionLabel: 'Ver oferta',
  },
  {
    id: 'promotion-3',
    business: {
      name: 'Moda & Estilo',
      logo: 'https://i.pravatar.cc/150?img=44',
      neighborhood: 'Centro',
    },
    title: 'Renove seu visual!',
    description:
      'Toda a coleção selecionada com descontos especiais. Venha conhecer nossas novidades e aproveitar!',
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900',
    discount: '30%',
    validUntil: '25/11/2026',
    likes: 124,
    actionLabel: 'Ver oferta',
  },
  {
    id: 'promotion-4',
    business: {
      name: 'Padaria Pão Quente',
      logo: 'https://i.pravatar.cc/150?img=51',
      neighborhood: 'Zumbi dos Palmares',
      verified: true,
    },
    title: 'Café da manhã com preço especial!',
    description:
      'Comece o dia com um delicioso café da manhã. Temos uma oferta especial esperando por você!',
    image:
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=900',
    discount: '10%',
    validUntil: '18/11/2026',
    likes: 37,
    actionLabel: 'Ver oferta',
  },
]

export default function PromoTab() {
  const [selectedNeighborhood, setSelectedNeighborhood] = useState('Todos')

  const neighborhoods = [
    'Todos',
    'Zumbi dos Palmares',
    'Centro',
  ]

  const promotions = MOCK_PROMOTIONS.filter((promotion) => {
    if (selectedNeighborhood === 'Todos') return true

    return promotion.business.neighborhood === selectedNeighborhood
  })

  return (
    <section className="container section">
      {/* Cabeçalho */}
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Promoções do bairro
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Encontre ofertas especiais perto de você.
          </p>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-100 text-yellow-700">
          <Tag size={20} />
        </div>
      </div>

      {/* Filtro por bairro */}
      <div className="mb-4">
        <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-gray-500">
          <SlidersHorizontal size={14} />
          FILTRAR POR LOCALIZAÇÃO
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          {neighborhoods.map((neighborhood) => {
            const active = selectedNeighborhood === neighborhood

            return (
              <button
                key={neighborhood}
                type="button"
                onClick={() => setSelectedNeighborhood(neighborhood)}
                aria-pressed={active}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-yellow-400 text-gray-950'
                    : 'border border-gray-200 bg-white text-gray-600'
                }`}
              >
                {neighborhood}
              </button>
            )
          })}
        </div>
      </div>

      {/* Lista de promoções */}
      {promotions.length > 0 ? (
        <div className="flex flex-col gap-4">
          {promotions.map((promotion) => (
            <PromotionCard
              key={promotion.id}
              promotion={promotion}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-14 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
            <Tag size={27} className="text-gray-400" />
          </div>

          <h3 className="text-base font-semibold text-gray-800">
            Nenhuma promoção encontrada
          </h3>

          <p className="mt-2 max-w-xs text-sm text-gray-500">
            Ainda não temos ofertas disponíveis nesta localização. Confira outras regiões!
          </p>
        </div>
      )}
    </section>
  )
}
