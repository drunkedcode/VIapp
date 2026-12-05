
import { Search, X } from 'lucide-react'

interface OpportunitySearchProps {
  value: string
  onChange: (value: string) => void
}

export default function OpportunitySearch({
  value,
  onChange,
}: OpportunitySearchProps) {
  return (
    <div className="relative">
      <Search
        size={19}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Buscar pedidos ou serviços..."
        aria-label="Buscar oportunidades"
        className="w-full rounded-2xl border border-gray-200 bg-white py-3 pl-11 pr-11 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100"
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Limpar busca"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
        >
          <X size={17} />
        </button>
      )}
    </div>
  )
}
