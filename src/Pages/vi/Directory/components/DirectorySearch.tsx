
import { Search, X } from 'lucide-react'

interface DirectorySearchProps {
  value: string
  onChange: (value: string) => void
}

export default function DirectorySearch({
  value,
  onChange,
}: DirectorySearchProps) {
  return (
    <div className="flex h-12 items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 shadow-sm">
      <Search size={19} className="shrink-0 text-gray-400" />

      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Buscar negócios ou categorias..."
        className="h-full min-w-0 flex-1 bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="text-gray-400 transition hover:text-gray-700"
          aria-label="Limpar busca"
        >
          <X size={17} />
        </button>
      )}
    </div>
  )
}
