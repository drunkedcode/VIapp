
import type { LucideIcon } from 'lucide-react'
import { TrendingDown, TrendingUp } from 'lucide-react'

interface MetricCardProps {
  label: string
  value: string
  change: string
  positive?: boolean
  icon: LucideIcon
}

export default function MetricCard({
  label,
  value,
  change,
  positive = true,
  icon: Icon,
}: MetricCardProps) {
  return (
    <article className="flex min-w-0 flex-col items-center rounded-2xl border border-gray-100 bg-white p-3 text-center shadow-sm">
      <Icon size={23} className="mb-2 text-slate-800" />

      <span className="text-xs font-medium text-gray-600">
        {label}
      </span>

      <strong className="mt-2 text-2xl font-bold tracking-tight text-gray-950">
        {value}
      </strong>

      <span
        className={`mt-1 flex items-center gap-1 text-xs font-bold ${
          positive ? 'text-green-600' : 'text-red-600'
        }`}
      >
        {positive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
        {change}
      </span>
    </article>
  )
}
