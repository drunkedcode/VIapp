
import type { ReactNode } from 'react'

interface FabProps {
  label: string
  icon: ReactNode
  onClick: () => void
  className?: string
}

export default function Fab({
  label,
  icon,
  onClick,
  className = '',
}: FabProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-4 z-40 inline-flex items-center gap-2 rounded-full bg-yellow-400 px-5 py-3.5 text-sm font-bold text-gray-950 shadow-lg transition hover:bg-yellow-300 active:scale-95 ${className}`}
    >
      {icon}
      {label}
    </button>
  )
}
