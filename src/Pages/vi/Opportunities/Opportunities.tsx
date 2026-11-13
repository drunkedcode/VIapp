
import { useMemo, useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Plus } from 'lucide-react'

import Tabs, { type TabItem } from '@/Shared/ui/Tabs/Tabs'
import FilterChips, {
  type FilterOption,
} from '@/Shared/ui/filters/FilterChips'
import Fab from '@/Shared/ui/fab/Fab'

import OpportunityCard, {
  type Opportunity,
} from './components/OpportunityCard'
import OpportunitySearch from './components/OpportunitySearch'
import OpportunityEmpty from './components/OpportunityEmpty'

type TabKey = 'All' | 'Requests' | 'Offers'

interface OpportunityRouteState {
  createdOpportunity?: Opportunity
}

const ALL_TABS: TabItem<TabKey>[] = [
  { key: 'All', label: 'Todas' },
  { key: 'Requests', label: 'Pedidos' },
  { key: 'Offers', label: 'Ofertas' },
]

const CATEGORIES: FilterOption[] = [
  { value: 'all', label: 'Todas' },
  { value: 'Construção', label: 'Construção' },
  { value: 'Reparos', label: 'Reparos' },
  { value: 'Limpeza', label: 'Limpeza' },
  { value: 'Entregas', label: 'Entregas' },
  { value: 'Outros', label: 'Outros' },
]

const MOCK_OPPORTUNITIES: Opportunity[] = [
  {
    id: '1',
    type: 'request',
    title: 'Preciso de um eletricista',
    description:
      'Preciso de alguém para verificar uma tomada e fazer alguns ajustes na instalação de casa.',
    category: 'Reparos',
    neighborhood: 'Zumbi dos Palmares',
    priceLabel: 'A combinar',
    author: 'Carlos Mendes',
    createdAt: 'Há 20 min',
  },
  {
    id: '2',
    type: 'offer',
    title: 'Serviços de pintura residencial',
    description:
      'Faço pintura de casas e apartamentos. Trabalho com acabamento, pequenos reparos e orçamento sem compromisso.',
    category: 'Construção',
    neighborhood: 'Centro',
    priceLabel: 'A combinar',
    author: 'João Ferreira',
    createdAt: 'Há 1 hora',
  },
  {
    id: '3',
    type: 'request',
    title: 'Preciso de ajuda com uma mudança',
    description:
      'Procuro alguém com veículo para transportar alguns móveis pequenos dentro do bairro.',
    category: 'Entregas',
    neighborhood: 'São Bento',
    priceLabel: 'R$ 100',
    author: 'Mariana Costa',
    createdAt: 'Há 3 horas',
  },
  {
    id: '4',
    type: 'offer',
    title: 'Faxina e limpeza residencial',
    description:
      'Ofereço serviços de limpeza para casas e apartamentos. Tenho experiência e referências.',
    category: 'Limpeza',
    neighborhood: 'Zumbi dos Palmares',
    priceLabel: 'A combinar',
    author: 'Ana Paula',
    createdAt: 'Ontem',
  },
  {
    id: '5',
    type: 'request',
    title: 'Procuro pedreiro para pequeno serviço',
    description:
      'Preciso assentar alguns pisos e fazer um pequeno reparo no banheiro.',
    category: 'Construção',
    neighborhood: 'Centro',
    priceLabel: 'A combinar',
    author: 'Roberto Lima',
    createdAt: 'Ontem',
  },
]

const isTabKey = (value: string | null): value is TabKey =>
  ALL_TABS.some((tab) => tab.key === value)

export default function Opportunities() {
  const navigate = useNavigate()
  const location = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()

  const routeState = location.state as OpportunityRouteState | null

  const [opportunities] = useState<Opportunity[]>(() => {
    const created = routeState?.createdOpportunity

    return created
      ? [created, ...MOCK_OPPORTUNITIES]
      : MOCK_OPPORTUNITIES
  })

  const [category, setCategory] = useState('all')
  const [search, setSearch] = useState('')

  const rawTab = searchParams.get('tab')
  const currentTab: TabKey = isTabKey(rawTab) ? rawTab : 'All'

  const changeTab = (tab: TabKey) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        next.set('tab', tab)
        return next
      },
      { replace: true },
    )
  }

  const filteredOpportunities = useMemo(() => {
    const term = search.trim().toLowerCase()

    return opportunities.filter((opportunity) => {
      const matchesTab =
        currentTab === 'All' ||
        (currentTab === 'Requests' && opportunity.type === 'request') ||
        (currentTab === 'Offers' && opportunity.type === 'offer')

      const matchesCategory =
        category === 'all' || opportunity.category === category

      const matchesSearch =
        !term ||
        opportunity.title.toLowerCase().includes(term) ||
        opportunity.description.toLowerCase().includes(term) ||
        opportunity.category.toLowerCase().includes(term) ||
        opportunity.neighborhood.toLowerCase().includes(term)

      return matchesTab && matchesCategory && matchesSearch
    })
  }, [opportunities, currentTab, category, search])

  const handleInterest = (opportunity: Opportunity) => {
    // Integración de contacto pendiente.
    console.log('Interesse na oportunidade:', opportunity)
  }

  const handleCreate = () => {
    navigate('/oportunity/create')
  }

  const handleClearFilters = () => {
    setSearch('')
    setCategory('all')
    changeTab('All')
  }

  const isSearching =
    Boolean(search.trim()) ||
    category !== 'all' ||
    currentTab !== 'All'

  return (
    <div className="flex min-w-0 w-full flex-col gap-2">
      <Tabs
        tabs={ALL_TABS}
        active={currentTab}
        onChange={changeTab}
        variant="top"
        ariaLabel="Filtrar oportunidades"
      />

      <section className="mx-auto w-full max-w-3xl px-4 pb-28 pt-2">
        <div className="mb-5">
          <h1 className="text-xl font-extrabold text-gray-950">
            Oportunidades
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Conecte-se com pessoas da sua região.
          </p>
        </div>

        <div className="mb-4">
          <OpportunitySearch
            value={search}
            onChange={setSearch}
          />
        </div>

        <div className="mb-5">
          <FilterChips
            options={CATEGORIES}
            value={category}
            onChange={setCategory}
            ariaLabel="Filtrar oportunidades por categoria"
          />
        </div>

        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm font-semibold text-gray-700">
            {filteredOpportunities.length}{' '}
            {filteredOpportunities.length === 1
              ? 'publicação'
              : 'publicações'}
          </p>
        </div>

        {filteredOpportunities.length > 0 ? (
          <div className="space-y-4">
            {filteredOpportunities.map((opportunity) => (
              <OpportunityCard
                key={opportunity.id}
                opportunity={opportunity}
                onInterest={handleInterest}
              />
            ))}
          </div>
        ) : (
          <OpportunityEmpty
            searching={isSearching}
            onClear={handleClearFilters}
            onCreate={handleCreate}
          />
        )}
      </section>

      <Fab
        label="Publicar"
        icon={<Plus size={20} />}
        onClick={handleCreate}
      />
    </div>
  )
}
