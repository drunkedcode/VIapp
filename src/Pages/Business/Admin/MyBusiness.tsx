
import { useNavigate } from 'react-router-dom'
import { ArrowRight, MapPin, Store, CheckCircle2 } from 'lucide-react'

interface Business {
  id: string
  name: string
  category: string
  image: string
  status: 'approved' | 'pending' | 'rejected'
  locations: string[]
}

const MOCK_BUSINESSES: Business[] = [
  {
    id: 'butcher-1',
    name: 'Açougue do Zé',
    category: 'Açougue',
    image:
      'https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=500',
    status: 'approved',
    locations: ['Batel', 'Capão Raso'],
  },
  {
    id: 'barber-1',
    name: 'Barbearia do Juan',
    category: 'Barbearia',
    image:
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=500',
    status: 'approved',
    locations: ['Centro'],
  },
]

const STATUS_CONFIG = {
  approved: {
    label: 'Aprovado',
    className: 'bg-green-100 text-green-700',
    icon: CheckCircle2,
  },
  pending: {
    label: 'Em análise',
    className: 'bg-yellow-100 text-yellow-700',
    icon: CheckCircle2,
  },
  rejected: {
    label: 'Rejeitado',
    className: 'bg-red-100 text-red-700',
    icon: CheckCircle2,
  },
}

export default function MyBusiness() {
  const navigate = useNavigate()

  const handleSelectBusiness = (business: Business) => {
    // TODO: guardar el negocio seleccionado en el contexto administrativo.
    // Las rutas del área privada se definirán posteriormente.
    console.log('Negócio selecionado:', business.id)

    navigate('/business/admin/analytics', {
      state: { businessId: business.id },
    })
  }

  return (
    <main className="container section">
      <div className="mb-5">
        <div className="mb-2 flex items-center gap-2">
          <Store size={21} className="text-yellow-500" />
          <h1 className="text-xl font-bold text-gray-900">
            Meus negócios
          </h1>
        </div>

        <p className="text-sm text-gray-500">
          Escolha qual negócio deseja administrar.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {MOCK_BUSINESSES.map((business) => {
          const status = STATUS_CONFIG[business.status]
          const StatusIcon = status.icon

          return (
            <button
              key={business.id}
              type="button"
              onClick={() => handleSelectBusiness(business)}
              className="group flex w-full items-center gap-3 rounded-2xl border border-gray-200 bg-white p-3 text-left shadow-sm transition hover:border-yellow-400 hover:shadow-md active:scale-[0.99]"
            >
              <img
                src={business.image}
                alt={business.name}
                className="h-24 w-24 shrink-0 rounded-xl object-cover"
              />

              <div className="min-w-0 flex-1">
                <h2 className="text-base font-bold text-gray-900">
                  {business.name}
                </h2>

                <p className="mt-0.5 text-xs text-gray-500">
                  {business.category}
                </p>

                <div className="mt-1 flex items-start gap-1">
                  <MapPin
                    size={14}
                    className="mt-0.5 shrink-0 text-gray-400"
                  />

                  <span className="text-xs leading-relaxed text-gray-600">
                    {business.locations.length}{' '}
                    {business.locations.length === 1
                      ? 'unidade'
                      : 'unidades'}
                    {' · '}
                    {business.locations.join(' e ')}
                  </span>
                </div>

                <span
                  className={`mt-2 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${status.className}`}
                >
                  <StatusIcon size={12} />
                  {status.label}
                </span>
              </div>

              <ArrowRight
                size={21}
                className="shrink-0 text-gray-400 transition group-hover:translate-x-1 group-hover:text-yellow-500"
              />
            </button>
          )
        })}
      </div>
    </main>
  )
}
