
import { useState } from 'react'
import { Check, Pencil, UserRound } from 'lucide-react'
import UserHeader from '../components/UserHeader'
import UserInfo from '../components/UserInfo'

const MOCK_USER = {
  name: 'Ana Oliveira',
  email: 'ana.oliveira@email.com',
  phone: '(92) 99999-1234',
  neighborhood: 'Zumbi dos Palmares',
  avatar: '',
}

export default function ProfileDetails() {
  const [form, setForm] = useState(MOCK_USER)
  const [isEditing, setIsEditing] = useState(false)

  const updateField = (field: keyof typeof form, value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }))
  }

  const handleCancel = () => {
    setForm(MOCK_USER)
    setIsEditing(false)
  }

  const handleSave = () => {
    console.log('Dados pessoais:', form)
    setIsEditing(false)
  }

  return (
    <div className="space-y-4 px-4 pb-6">
      <UserHeader
        name={form.name}
        neighborhood={form.neighborhood}
        avatar={form.avatar}
      />

      <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
        <div className="flex items-center justify-between border-b border-gray-100 p-4">
          <div>
            <h2 className="text-base font-bold text-gray-900">
              Dados pessoais
            </h2>
            <p className="mt-0.5 text-xs text-gray-500">
              Gerencie suas informações pessoais.
            </p>
          </div>

          {!isEditing && (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
            >
              <Pencil size={15} />
              Editar
            </button>
          )}
        </div>

        <div className="space-y-4 p-4">
          <div className="flex items-center gap-2">
            <UserRound size={18} className="text-gray-400" />
            <h3 className="text-sm font-semibold text-gray-800">
              Informações da conta
            </h3>
          </div>

          <UserInfo
            label="Nome completo"
            value={form.name}
            editing={isEditing}
            onChange={(value) => updateField('name', value)}
          />

          <UserInfo
            label="E-mail"
            value={form.email}
            editing={isEditing}
            onChange={(value) => updateField('email', value)}
            type="email"
          />

          <UserInfo
            label="Telefone"
            value={form.phone}
            editing={isEditing}
            onChange={(value) => updateField('phone', value)}
            type="tel"
          />

          <UserInfo
            label="Bairro"
            value={form.neighborhood}
            editing={isEditing}
            onChange={(value) => updateField('neighborhood', value)}
          />

          {isEditing && (
            <div className="flex flex-col-reverse gap-2 border-t border-gray-100 pt-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={handleCancel}
                className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
              >
                Cancelar
              </button>

              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-5 py-3 text-sm font-bold text-gray-950 hover:bg-yellow-300"
              >
                <Check size={17} />
                Salvar alterações
              </button>
            </div>
          )}
        </div>
      </section>

      <p className="px-1 text-xs leading-relaxed text-gray-400">
        Suas informações pessoais são privadas e não possuem um perfil público
        para outros moradores.
      </p>
    </div>
  )
}
