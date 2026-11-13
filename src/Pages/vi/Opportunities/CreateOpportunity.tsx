
import { useState, type FormEvent, type ChangeEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowLeft,
  Camera,
  HandHeart,
  BriefcaseBusiness,
  MapPin,
} from 'lucide-react'

import type { Opportunity } from './components/OpportunityCard'

type OpportunityType = 'request' | 'offer'
type PriceMode = 'defined' | 'negotiable' | 'free'

const CATEGORIES = [
  'Construção',
  'Reparos',
  'Limpeza',
  'Entregas',
  'Outros',
]

const NEIGHBORHOODS = [
  'Zumbi dos Palmares',
  'Centro',
  'São Bento',
]

export default function CreateOpportunity() {
  const navigate = useNavigate()

  const [type, setType] = useState<OpportunityType>('request')
  const [category, setCategory] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [neighborhood, setNeighborhood] = useState('')
  const [priceMode, setPriceMode] = useState<PriceMode>('negotiable')
  const [price, setPrice] = useState('')
  const [photo, setPhoto] = useState<File | null>(null)

  const [error, setError] = useState('')

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null

    if (file && !file.type.startsWith('image/')) {
      setError('Selecione um arquivo de imagem válido.')
      return
    }

    if (file && file.size > 5 * 1024 * 1024) {
      setError('A imagem deve ter no máximo 5 MB.')
      return
    }

    setError('')
    setPhoto(file)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')

    if (!category || !neighborhood) {
      setError('Preencha a categoria e o bairro.')
      return
    }

    if (priceMode === 'defined' && !price.trim()) {
      setError('Informe o valor da publicação.')
      return
    }

    const priceLabel =
      priceMode === 'free'
        ? 'Gratuito'
        : priceMode === 'negotiable'
          ? 'A combinar'
          : `R$ ${price}`

    const newOpportunity: Opportunity = {
      id: crypto.randomUUID(),
      type,
      title: title.trim(),
      description: description.trim(),
      category,
      neighborhood,
      priceLabel,
      author: 'Você',
      createdAt: 'Agora',
      photoName: photo?.name,
    }

    // Mock local: preparado para futura integração com a API.
    console.log('Nova oportunidade:', {
      ...newOpportunity,
      photo,
    })

    navigate('/oportunity', {
      state: { createdOpportunity: newOpportunity },
    })
  }

  return (
    <section className="mx-auto w-full max-w-2xl px-4 pb-8 pt-4">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-gray-950"
      >
        <ArrowLeft size={18} />
        Voltar
      </button>

      <div className="mb-6">
        <h1 className="text-xl font-extrabold text-gray-950">
          Criar publicação
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Compartilhe o que você precisa ou o serviço que oferece.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-bold text-gray-800">
            O que você deseja publicar?
          </label>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setType('request')}
              aria-pressed={type === 'request'}
              className={`flex flex-col items-center gap-2 rounded-2xl border p-4 text-center transition ${
                type === 'request'
                  ? 'border-yellow-400 bg-yellow-50 text-gray-950 ring-1 ring-yellow-400'
                  : 'border-gray-200 bg-white text-gray-500 hover:bg-gray-50'
              }`}
            >
              <HandHeart size={24} />
              <span className="text-sm font-bold">Preciso de algo</span>
              <span className="text-xs">Publicar um pedido</span>
            </button>

            <button
              type="button"
              onClick={() => setType('offer')}
              aria-pressed={type === 'offer'}
              className={`flex flex-col items-center gap-2 rounded-2xl border p-4 text-center transition ${
                type === 'offer'
                  ? 'border-yellow-400 bg-yellow-50 text-gray-950 ring-1 ring-yellow-400'
                  : 'border-gray-200 bg-white text-gray-500 hover:bg-gray-50'
              }`}
            >
              <BriefcaseBusiness size={24} />
              <span className="text-sm font-bold">Quero oferecer</span>
              <span className="text-xs">Divulgar um serviço</span>
            </button>
          </div>
        </div>

        <div>
          <label
            htmlFor="opportunity-title"
            className="mb-2 block text-sm font-bold text-gray-800"
          >
            Título
          </label>
          <input
            id="opportunity-title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder={
              type === 'request'
                ? 'Ex.: Preciso de um eletricista'
                : 'Ex.: Ofereço serviços de pintura'
            }
            maxLength={80}
            required
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100"
          />
          <p className="mt-1 text-right text-xs text-gray-400">
            {title.length}/80
          </p>
        </div>

        <div>
          <label
            htmlFor="opportunity-description"
            className="mb-2 block text-sm font-bold text-gray-800"
          >
            Descrição
          </label>
          <textarea
            id="opportunity-description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Explique os detalhes da sua publicação..."
            rows={4}
            maxLength={500}
            required
            className="w-full resize-y rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100"
          />
          <p className="mt-1 text-right text-xs text-gray-400">
            {description.length}/500
          </p>
        </div>

        <div>
          <label
            htmlFor="opportunity-category"
            className="mb-2 block text-sm font-bold text-gray-800"
          >
            Categoria
          </label>
          <select
            id="opportunity-category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            required
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100"
          >
            <option value="">Selecione uma categoria</option>
            {CATEGORIES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-bold text-gray-800">
            Valor
          </label>

          <div className="grid grid-cols-3 gap-2">
            {[
              { value: 'negotiable', label: 'A combinar' },
              { value: 'defined', label: 'Valor definido' },
              { value: 'free', label: 'Gratuito' },
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setPriceMode(option.value as PriceMode)}
                aria-pressed={priceMode === option.value}
                className={`rounded-xl border px-2 py-3 text-xs font-semibold transition ${
                  priceMode === option.value
                    ? 'border-yellow-400 bg-yellow-50 text-gray-950'
                    : 'border-gray-200 bg-white text-gray-500'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          {priceMode === 'defined' && (
            <div className="relative mt-3">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-500">
                R$
              </span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                placeholder="0,00"
                required
                className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-12 pr-4 text-sm text-gray-900 outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100"
              />
            </div>
          )}
        </div>

        <div>
          <label
            htmlFor="opportunity-neighborhood"
            className="mb-2 block text-sm font-bold text-gray-800"
          >
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} />
              Bairro
            </span>
          </label>
          <select
            id="opportunity-neighborhood"
            value={neighborhood}
            onChange={(event) => setNeighborhood(event.target.value)}
            required
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none focus:border-yellow-400 focus:ring-2 focus:ring-yellow-100"
          >
            <option value="">Selecione seu bairro</option>
            {NEIGHBORHOODS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="opportunity-photo"
            className="mb-2 block text-sm font-bold text-gray-800"
          >
            Foto <span className="font-normal text-gray-400">(opcional)</span>
          </label>

          <label
            htmlFor="opportunity-photo"
            className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-gray-300 bg-white p-4 transition hover:border-yellow-400 hover:bg-yellow-50/40"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-500">
              <Camera size={21} />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-800">
                {photo ? photo.name : 'Adicionar uma foto'}
              </p>
              <p className="mt-1 text-xs text-gray-400">
                Imagem de até 5 MB
              </p>
            </div>
          </label>

          <input
            id="opportunity-photo"
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="sr-only"
          />
        </div>

        {error && (
          <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full rounded-xl bg-yellow-400 px-5 py-3.5 text-sm font-extrabold text-gray-950 transition hover:bg-yellow-300"
        >
          Publicar oportunidade
        </button>

        <p className="text-center text-xs leading-relaxed text-gray-400">
          Ao publicar, sua oportunidade ficará visível para pessoas da sua região.
        </p>
      </form>
    </section>
  )
}
