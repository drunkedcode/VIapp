
const CATEGORIES = [
  'Todos',
  'Alimentação',
  'Beleza',
  'Saúde',
  'Serviços',
  'Comércio',
]

interface CategoryFilterProps {
  active: string
  onChange: (category: string) => void
}

export default function CategoryFilter({
  active,
  onChange,
}: CategoryFilterProps) {
  return (
    <div className="-mx-4 overflow-x-auto px-4 scrollbar-none">
      <div className="flex w-max gap-2">
        {CATEGORIES.map((category) => {
          const selected = active === category

          return (
            <button
              key={category}
              type="button"
              onClick={() => onChange(category)}
              className={`rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition ${
                selected
                  ? 'bg-yellow-400 text-gray-950'
                  : 'border border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              {category}
            </button>
          )
        })}
      </div>
    </div>
  )
}
