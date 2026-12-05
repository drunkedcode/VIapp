
import { useState } from 'react'
import {
  Bell,
  LockKeyhole,
  MapPin,
  ShieldCheck,
  ChevronRight,
  Eye,
  Trash2,
} from 'lucide-react'

interface SettingToggleProps {
  title: string
  description: string
  checked: boolean
  onChange: (value: boolean) => void
  icon: React.ReactNode
}

function SettingToggle({
  title,
  description,
  checked,
  onChange,
  icon,
}: SettingToggleProps) {
  return (
    <div className="flex items-center gap-3 py-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-600">
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold text-gray-800">
          {title}
        </h3>
        <p className="mt-0.5 text-xs text-gray-500">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          checked ? 'bg-yellow-400' : 'bg-gray-300'
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
            checked ? 'translate-x-5' : 'translate-x-0.5'
          }`}
        />
      </button>
    </div>
  )
}

export default function AccountSettings() {
  const [notifications, setNotifications] = useState(true)
  const [promotions, setPromotions] = useState(true)
  const [location, setLocation] = useState(true)

  return (
    <div className="space-y-4 px-4 pb-6">
      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 p-4">
          <h2 className="text-base font-bold text-gray-900">
            Preferências
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Personalize como você utiliza a VI.
          </p>
        </div>

        <div className="divide-y divide-gray-100 px-4">
          <SettingToggle
            title="Notificações"
            description="Receber atualizações e avisos da VI."
            checked={notifications}
            onChange={setNotifications}
            icon={<Bell size={19} />}
          />

          <SettingToggle
            title="Novidades e promoções"
            description="Receber novidades dos negócios que acompanha."
            checked={promotions}
            onChange={setPromotions}
            icon={<Eye size={19} />}
          />

          <SettingToggle
            title="Localização"
            description="Permitir o uso da localização enquanto utiliza a VI."
            checked={location}
            onChange={setLocation}
            icon={<MapPin size={19} />}
          />
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <div className="border-b border-gray-100 p-4">
          <h2 className="text-base font-bold text-gray-900">
            Segurança e privacidade
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Gerencie o acesso e a proteção da sua conta.
          </p>
        </div>

        <div className="divide-y divide-gray-100">
          <button
            type="button"
            onClick={() => console.log('Alterar senha')}
            className="flex w-full items-center gap-3 p-4 text-left transition hover:bg-gray-50"
          >
            <LockKeyhole size={19} className="text-gray-500" />
            <span className="flex-1">
              <span className="block text-sm font-semibold text-gray-800">
                Alterar senha
              </span>
              <span className="mt-0.5 block text-xs text-gray-500">
                Atualize sua senha de acesso.
              </span>
            </span>
            <ChevronRight size={18} className="text-gray-400" />
          </button>

          <button
            type="button"
            onClick={() => console.log('Privacidade da conta')}
            className="flex w-full items-center gap-3 p-4 text-left transition hover:bg-gray-50"
          >
            <ShieldCheck size={19} className="text-gray-500" />
            <span className="flex-1">
              <span className="block text-sm font-semibold text-gray-800">
                Privacidade dos dados
              </span>
              <span className="mt-0.5 block text-xs text-gray-500">
                Consulte como seus dados são utilizados.
              </span>
            </span>
            <ChevronRight size={18} className="text-gray-400" />
          </button>
        </div>
      </section>

      <section className="rounded-2xl border border-rose-100 bg-white p-4">
        <div className="flex items-start gap-3">
          <Trash2 size={20} className="mt-0.5 text-rose-500" />

          <div className="flex-1">
            <h2 className="text-sm font-bold text-gray-900">
              Excluir minha conta
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-gray-500">
              Solicite a exclusão da sua conta e dos dados associados,
              conforme nossa política de privacidade.
            </p>

            <button
              type="button"
              onClick={() => console.log('Solicitar exclusão da conta')}
              className="mt-3 text-sm font-semibold text-rose-600 hover:text-rose-700"
            >
              Solicitar exclusão
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
