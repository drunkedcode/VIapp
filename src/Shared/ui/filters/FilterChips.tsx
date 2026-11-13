
export interface FilterOption {
  value: string
  label: string
}

interface FilterChipsProps {
  options: FilterOption[]
  value: string
  onChange: (value: string) => void
  ariaLabel?: string
  className?: string
}

export default function FilterChips({
  options,
  value,
  onChange,
  ariaLabel = 'Filtrar resultados',
  className = '',
}: FilterChipsProps) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`-mx-4 overflow-x-auto px-4 scrollbar-none ${className}`}
    >
      <div className="flex w-max gap-2">
        {options.map((option) => {
          const active = value === option.value

          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(option.value)}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                active
                  ? 'border-yellow-400 bg-yellow-400 text-gray-950'
                  : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
