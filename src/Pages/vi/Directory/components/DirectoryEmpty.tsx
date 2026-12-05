
import { SearchX } from 'lucide-react'

interface DirectoryEmptyProps {
  onClear: () => void
}

export default function DirectoryEmpty({ onClear }: DirectoryEmptyProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-200 px-5 py-12 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
        <SearchX size={22} className="text-gray-400" />
      </div>

      <h3 className="text-sm font-bold text-gray-800">
        Nenhum negócio encontrado
      </h3>

      <p className="mt-1 max-w-xs text-xs text-gray-500">
        Tente alterar sua busca ou remover alguns filtros.
      </p>

      <button
        type="button"
        onClick={onClear}
        className="mt-4 rounded-lg bg-yellow-400 px-4 py-2 text-xs font-bold text-gray-950"
      >
        Limpar filtros
      </button>
    </div>
  )
}
