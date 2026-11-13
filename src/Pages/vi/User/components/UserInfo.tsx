
interface UserInfoProps {
  label: string
  value: string
  editing?: boolean
  onChange?: (value: string) => void
  type?: string
  placeholder?: string
}

export default function UserInfo({
  label,
  value,
  editing = false,
  onChange,
  type = 'text',
  placeholder,
}: UserInfoProps) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-gray-700">
        {label}
      </span>

      {editing ? (
        <input
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange?.(event.target.value)}
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100"
        />
      ) : (
        <div className="min-h-11 rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 text-sm text-gray-800">
          {value || 'Não informado'}
        </div>
      )}
    </label>
  )
}
