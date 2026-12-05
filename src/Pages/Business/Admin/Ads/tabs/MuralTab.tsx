
import { useState } from 'react'
import {
  Plus,
  Image as ImageIcon,
  Clock3,
  CheckCircle2,
  XCircle,
  Eye,
  MessageCircle,
  MoreVertical,
  ArrowLeft,
} from 'lucide-react'

import TextField from '@/Shared/ui/forms/TextField'
import ImageUpload from '@/Shared/ui/media/image/ImageUpload'

type AdStatus = 'standby' | 'approved' | 'rejected'
type AdType = 'promotion' | 'offer' | 'announcement'

interface Ad {
  id: string
  title: string
  description: string
  image: string
  date: string
  status: AdStatus
  views: number
  comments: number
  type?: AdType
  validity?: string
  rejectionReason?: string
}

const MOCK_ADS: Ad[] = [
  {
    id: '1',
    title: 'Promoção de fim de semana',
    description: 'Ofertas especiais para você aproveitar!',
    image: '',
    date: '20/11/2026',
    status: 'approved',
    views: 1250,
    comments: 18,
  },
  {
    id: '2',
    title: 'Novidades chegaram!',
    description: 'Confira nossos novos produtos.',
    image: '',
    date: '22/11/2026',
    status: 'standby',
    views: 0,
    comments: 0,
  },
  {
    id: '3',
    title: 'Oferta especial',
    description: 'Descontos exclusivos para o bairro.',
    image: '',
    date: '18/11/2026',
    status: 'rejected',
    views: 0,
    comments: 0,
    rejectionReason: 'A imagem não está de acordo com as regras de publicação.',
  },
]

const STATUS_CONFIG = {
  standby: {
    label: 'Em análise',
    icon: Clock3,
    className: 'bg-amber-100 text-amber-700',
  },
  approved: {
    label: 'Aprovada',
    icon: CheckCircle2,
    className: 'bg-green-100 text-green-700',
  },
  rejected: {
    label: 'Rejeitada',
    icon: XCircle,
    className: 'bg-red-100 text-red-700',
  },
}

const AD_TYPES = [
  { value: 'promotion', label: 'Promoção' },
  { value: 'offer', label: 'Oferta' },
  { value: 'announcement', label: 'Comunicado' },
] as const

export default function MuralTab() {
  const [ads, setAds] = useState<Ad[]>(MOCK_ADS)
  const [showForm, setShowForm] = useState(false)

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [type, setType] = useState<AdType>('promotion')
  const [validity, setValidity] = useState('')
  const [image, setImage] = useState<string | null>(null)

  const approved = ads.filter((ad) => ad.status === 'approved').length
  const standby = ads.filter((ad) => ad.status === 'standby').length

  const resetForm = () => {
    setTitle('')
    setDescription('')
    setType('promotion')
    setValidity('')
    setImage(null)
    setShowForm(false)
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!image) {
      alert('Adicione uma imagem para sua publicação.')
      return
    }

    const newAd: Ad = {
      id: crypto.randomUUID(),
      title,
      description,
      image,
      date: new Intl.DateTimeFormat('pt-BR').format(new Date()),
      status: 'standby',
      views: 0,
      comments: 0,
      type,
      validity: validity || undefined,
    }

    setAds((current) => [newAd, ...current])
    resetForm()
  }

  return (
    <div className="flex flex-col gap-4 px-4 pb-6">
      {/* Cabeçalho */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Publicações do Mural
          </h2>
          <p className="text-sm text-gray-500">
            Gerencie as publicidades do seu negócio.
          </p>
        </div>

        {!showForm && (
          <button
            type="button"
            onClick={() => setShowForm(true)}
            className="flex shrink-0 items-center gap-2 rounded-xl bg-yellow-400 px-3 py-2.5 text-sm font-bold text-black active:scale-95"
          >
            <Plus size={18} />
            Criar
          </button>
        )}
      </div>

      {/* Formulário */}
      {showForm ? (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-4"
        >
          <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
              aria-label="Voltar"
            >
              <ArrowLeft size={20} />
            </button>

            <div>
              <h3 className="font-bold text-gray-900">
                Nova publicação
              </h3>
              <p className="text-xs text-gray-500">
                Preencha os dados para enviar à VI.
              </p>
            </div>
          </div>

          <ImageUpload
            title="Adicionar imagem da publicação"
            hint="PNG, JPG ou WEBP • Máximo 5 MB"
            aspect="wide"
            previewUrl={image}
            onChange={(_file, previewUrl) => setImage(previewUrl)}
            onRemove={() => setImage(null)}
            onError={(errors) => {
              alert(errors.map((error) => error.message).join('\n'))
            }}
          />

          <TextField
            label="Título"
            value={title}
            onChange={setTitle}
            placeholder="Ex.: Promoção especial de fim de semana"
            required
          />

          <div className="flex flex-col gap-2">
            <label
              htmlFor="ad-description"
              className="text-sm font-semibold text-gray-700"
            >
              Descrição <span className="text-red-500">*</span>
            </label>

            <textarea
              id="ad-description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Descreva sua publicação..."
              required
              rows={4}
              maxLength={500}
              className="w-full resize-none rounded-xl border border-gray-300 bg-white p-3 text-sm text-gray-900 outline-none focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500"
            />

            <span className="text-right text-xs text-gray-400">
              {description.length}/500
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="ad-type"
              className="text-sm font-semibold text-gray-700"
            >
              Tipo de publicação
            </label>

            <select
              id="ad-type"
              value={type}
              onChange={(event) => setType(event.target.value as AdType)}
              className="w-full rounded-xl border border-gray-300 bg-white p-3 text-sm text-gray-900 outline-none focus:border-yellow-500"
            >
              {AD_TYPES.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="ad-validity"
              className="text-sm font-semibold text-gray-700"
            >
              Validade da publicação
              <span className="ml-1 font-normal text-gray-400">
                (opcional)
              </span>
            </label>

            <input
              id="ad-validity"
              type="date"
              value={validity}
              onChange={(event) => setValidity(event.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="w-full rounded-xl border border-gray-300 bg-white p-3 text-sm text-gray-900 outline-none focus:border-yellow-500"
            />
          </div>

          <div className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
            <div className="flex items-center gap-2 font-bold">
              <Clock3 size={16} />
              Aprovação da VI
            </div>
            <p className="mt-1 text-xs">
              Sua publicação será analisada pela equipe VI antes de aparecer
              no Mural dos moradores.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={resetForm}
              className="flex-1 rounded-xl border border-gray-300 px-4 py-3 text-sm font-bold text-gray-700"
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="flex-1 rounded-xl bg-yellow-400 px-4 py-3 text-sm font-bold text-black active:scale-95"
            >
              Enviar para aprovação
            </button>
          </div>
        </form>
      ) : (
        <>
          {/* Resumo */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-gray-200 bg-white p-3">
              <p className="text-xs text-gray-500">Publicadas</p>
              <p className="mt-1 text-2xl font-bold text-gray-900">
                {approved}
              </p>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-3">
              <p className="text-xs text-gray-500">Em análise</p>
              <p className="mt-1 text-2xl font-bold text-amber-600">
                {standby}
              </p>
            </div>
          </div>

          {/* Lista de publicações */}
          <div className="flex flex-col gap-3">
            <h3 className="font-bold text-gray-900">
              Minhas publicações
            </h3>

            {ads.map((ad) => {
              const status = STATUS_CONFIG[ad.status]
              const StatusIcon = status.icon

              return (
                <article
                  key={ad.id}
                  className="overflow-hidden rounded-2xl border border-gray-200 bg-white"
                >
                  <div className="flex h-40 items-center justify-center bg-gray-100">
                    {ad.image ? (
                      <img
                        src={ad.image}
                        alt={ad.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <ImageIcon size={36} className="text-gray-400" />
                    )}
                  </div>

                  <div className="flex flex-col gap-3 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h4 className="font-bold text-gray-900">
                          {ad.title}
                        </h4>
                        <p className="mt-1 text-sm text-gray-500">
                          {ad.description}
                        </p>
                      </div>

                      <button
                        type="button"
                        aria-label="Mais opções"
                        className="shrink-0 rounded-lg p-1 text-gray-500"
                      >
                        <MoreVertical size={20} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-gray-400">
                        Enviada em {ad.date}
                      </span>

                      <span
                        className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${status.className}`}
                      >
                        <StatusIcon size={13} />
                        {status.label}
                      </span>
                    </div>

                    {ad.status === 'rejected' && ad.rejectionReason && (
                      <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                        <strong>Motivo da rejeição</strong>
                        <p className="mt-1">{ad.rejectionReason}</p>
                      </div>
                    )}

                    {ad.status === 'approved' && (
                      <div className="flex items-center gap-5 border-t border-gray-100 pt-3 text-sm text-gray-500">
                        <span className="flex items-center gap-1.5">
                          <Eye size={16} />
                          {ad.views}
                        </span>

                        <span className="flex items-center gap-1.5">
                          <MessageCircle size={16} />
                          {ad.comments}
                        </span>
                      </div>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
