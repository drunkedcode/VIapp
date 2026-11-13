import { MapPin, UserRound } from 'lucide-react'

interface UserHeaderProps {
  name: string
  neighborhood: string
  avatar?: string
  description?: string
}

export default function UserHeader({
  name,
  neighborhood,
  avatar,
  description = 'Sua conta pessoal na VI',
}: UserHeaderProps) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  return (
    <div className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4">
      <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-yellow-100 text-xl font-bold text-gray-900">
        {avatar ? (
          <img
            src={avatar}
            alt={name}
            className="h-full w-full object-cover"
          />
        ) : (
          initials || <UserRound size={26} />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <span className="text-xs font-semibold uppercase tracking-wide text-gray-400">
          Vizinho VI
        </span>

        <h2 className="mt-0.5 truncate text-lg font-bold text-gray-900">
          {name}
        </h2>

        <p className="mt-0.5 text-xs text-gray-500">
          {description}
        </p>

        <span className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-gray-600">
          <MapPin size={13} />
          {neighborhood}
        </span>
      </div>
    </div>
  )
}
