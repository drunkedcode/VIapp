
import { SearchX, Handshake } from 'lucide-react'

interface OpportunityEmptyProps {
  searching: boolean
  onClear: () => void
  onCreate: () => void
}

export default function OpportunityEmpty({
  searching,
  onClear,
  onCreate,
}: OpportunityEmptyProps) {
  if (searching) {
    return (
      <div className="flex flex-col items-center px-6 py-12 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
          <SearchX size={28} className="text-gray-400" />
        </div>

        <h3 className="text-base font-bold text-gray-900">
          Nenhum resultado encontrado
        </h3>
        <p className="mt-2 max-w-xs text-sm text-gray-500">
          Tente buscar por outro termo ou categoria.
        </p>

        <button
          type="button"
          onClick={onClear}
          className="mt-5 text-sm font-bold text-gray-900 underline underline-offset-4"
        >
          Limpar filtros
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center px-6 py-12 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-yellow-100">
        <Handshake size={30} className="text-yellow-700" />
      </div>

      <h3 className="text-base font-bold text-gray-900">
        Ainda não há publicações
      </h3>
      <p className="mt-2 max-w-xs text-sm leading-relaxed text-gray-500">
        Seja a primeira pessoa a publicar um pedido ou oferecer um serviço na sua região.
      </p>

      <button
        type="button"
        onClick={onCreate}
        className="mt-5 rounded-xl bg-yellow-400 px-5 py-3 text-sm font-bold text-gray-950 transition hover:bg-yellow-300"
      >
        Criar publicação
      </button>
    </div>
  )
}
