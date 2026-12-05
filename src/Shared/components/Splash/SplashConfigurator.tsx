import { useState } from 'react'
import { X } from 'lucide-react'
import TextField from '@/Shared/ui/forms/TextField'
import ImageUpload from '@/Shared/ui/media/image/ImageUpload'
import GalleryUpload from '@/Shared/ui/media/gallery/GalleryUpload'
import { revokeMediaItem, type MediaError, type MediaItem } from '@/Shared/ui/media/media.types'
import type { SplashColors } from './base/SplashFrame'
import type { SplashConfig, SplashEntry, SplashKey } from './splashRegistry'

/** Imagen elegida: URL para mostrarla y archivo original para enviarla (null si no hay archivo propio) */
export interface SplashImage {
  url: string
  file: File | null
}

/** Todo lo que el usuario decide para su splash. Es lo que se guarda en el wizard. */
export interface SplashSelection {
  variant: SplashKey
  colors: Required<SplashColors>
  title: string
  subtitle: string
  tagline: string
  logo: SplashImage | null
  image: SplashImage | null
  images: SplashImage[]
}

/** Convierte la selección en las props que recibe el componente del splash */
export function selectionToProps(s: SplashSelection): SplashConfig {
  return {
    ...s.colors,
    title: s.title,
    subtitle: s.subtitle.trim() || undefined,
    tagline: s.tagline.trim() || undefined,
    logoUrl: s.logo?.url ?? null,
    imageUrl: s.image?.url ?? null,
    images: s.images.map((i) => i.url),
  }
}

const PRESETS: { name: string; colors: Required<SplashColors> }[] = [
  {
    name: 'VI',
    colors: { backgroundColor: '#0F172A', textColor: '#FFFFFF', accentColor: '#FFC700', accentTextColor: '#0F172A' },
  },
  {
    name: 'Claro',
    colors: { backgroundColor: '#FFFFFF', textColor: '#0F172A', accentColor: '#FFC700', accentTextColor: '#0F172A' },
  },
  {
    name: 'Verde',
    colors: { backgroundColor: '#064E3B', textColor: '#ECFDF5', accentColor: '#34D399', accentTextColor: '#064E3B' },
  },
  {
    name: 'Vinho',
    colors: { backgroundColor: '#4C0519', textColor: '#FFF1F2', accentColor: '#FB7185', accentTextColor: '#4C0519' },
  },
  {
    name: 'Azul',
    colors: { backgroundColor: '#0B2545', textColor: '#FFFFFF', accentColor: '#5BC0EB', accentTextColor: '#0B2545' },
  },
  {
    name: 'Laranja',
    colors: { backgroundColor: '#1C1917', textColor: '#FAFAF9', accentColor: '#FB923C', accentTextColor: '#1C1917' },
  },
]

const sameColors = (a: Required<SplashColors>, b: Required<SplashColors>) =>
  a.backgroundColor.toLowerCase() === b.backgroundColor.toLowerCase() &&
  a.textColor.toLowerCase() === b.textColor.toLowerCase() &&
  a.accentColor.toLowerCase() === b.accentColor.toLowerCase() &&
  a.accentTextColor.toLowerCase() === b.accentTextColor.toLowerCase()

function ColorField({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (value: string) => void
}) {
  return (
    <label className="flex items-center gap-3 rounded-[var(--radius-md)] border border-[var(--border-light)] p-2">
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 w-9 shrink-0 cursor-pointer rounded-md border-0 bg-transparent p-0"
      />
      <span className="min-w-0">
        <span className="block text-xs font-semibold text-[var(--text-dark)]">{label}</span>
        <span className="block text-[11px] uppercase text-[var(--text-muted)]">{value}</span>
      </span>
    </label>
  )
}

interface SplashConfiguratorProps {
  entry: SplashEntry
  initial: SplashSelection
  onApply: (selection: SplashSelection) => void
  onCancel: () => void
}

/** Página superpuesta donde se configura lo que el splash elegido pide */
export default function SplashConfigurator({
  entry,
  initial,
  onApply,
  onCancel,
}: SplashConfiguratorProps) {
  const [draft, setDraft] = useState<SplashSelection>(initial)
  const [attempted, setAttempted] = useState(false)
  const [mediaError, setMediaError] = useState<string | null>(null)

  const { needs } = entry
  const maxImages = needs.images ?? 0

  const set = (patch: Partial<SplashSelection>) =>
    setDraft((prev) => ({ ...prev, ...patch }))

  const setColor = (key: keyof Required<SplashColors>, value: string) =>
    setDraft((prev) => ({ ...prev, colors: { ...prev.colors, [key]: value } }))

  const titleError =
    attempted && !draft.title.trim() ? 'Informe o nome que aparece no splash' : undefined

  const handleApply = () => {
    setAttempted(true)
    if (!draft.title.trim()) return
    onApply({ ...draft, title: draft.title.trim() })
  }

  const handleMediaError = (errors: MediaError[]) =>
    setMediaError(errors[0]?.message ?? null)

  const addImages = (items: MediaItem[]) => {
    setMediaError(null)
    const room = Math.max(0, maxImages - draft.images.length)
    items.slice(room).forEach(revokeMediaItem)
    const added = items
      .slice(0, room)
      .map((i) => ({ url: i.url, file: i.rawFile ?? null }))
    set({ images: [...draft.images, ...added] })
  }

  const removeImage = (index: number) =>
    set({ images: draft.images.filter((_, i) => i !== index) })

  return (
    <div className="fixed inset-0 z-[70] mx-auto flex max-w-[var(--app-max-width)] animate-splash-rise flex-col bg-[var(--bg-card)]">
      {/* Encabezado */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-light)] px-4 pb-3 pt-[calc(0.75rem+env(safe-area-inset-top))]">
        <div className="min-w-0">
          <h2 className="truncate text-base font-extrabold text-[var(--text-dark)]">
            Personalizar splash
          </h2>
          <p className="text-xs text-[var(--text-muted)]">{entry.label}</p>
        </div>
        <button
          type="button"
          onClick={onCancel}
          aria-label="Fechar"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--bg-page)] text-[var(--text-dark)]"
        >
          <X size={18} />
        </button>
      </div>

      {/* Formulario */}
      <div className="grid flex-1 content-start gap-6 overflow-y-auto px-4 py-5">
        {/* Textos */}
        <section className="grid gap-3">
          <h3 className="text-sm font-bold">Textos</h3>
          <TextField
            label="Nome no splash"
            required
            value={draft.title}
            onChange={(v: string) => set({ title: v.slice(0, 40) })}
            error={titleError}
          />
          {needs.subtitle && (
            <TextField
              label="Frase de boas-vindas"
              value={draft.subtitle}
              onChange={(v: string) => set({ subtitle: v.slice(0, 90) })}
            />
          )}
          {needs.tagline && (
            <TextField
              label="Etiqueta (ex: Desde 1998)"
              value={draft.tagline}
              onChange={(v: string) => set({ tagline: v.slice(0, 30) })}
            />
          )}
        </section>

        {/* Colores */}
        <section className="grid gap-3">
          <h3 className="text-sm font-bold">Cores</h3>

          <div className="grid grid-cols-3 gap-2">
            {PRESETS.map((preset) => {
              const active = sameColors(draft.colors, preset.colors)
              return (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => set({ colors: preset.colors })}
                  aria-pressed={active}
                  className={`flex flex-col items-center gap-1.5 rounded-[var(--radius-md)] border p-2 text-xs font-semibold text-[var(--text-dark)] ${
                    active
                      ? 'border-[var(--brand-primary)] ring-2 ring-[var(--brand-primary)]/30'
                      : 'border-[var(--border-light)]'
                  }`}
                >
                  <span className="flex h-6 w-full overflow-hidden rounded-md border border-black/10">
                    <span className="flex-1" style={{ background: preset.colors.backgroundColor }} />
                    <span className="flex-1" style={{ background: preset.colors.accentColor }} />
                    <span className="flex-1" style={{ background: preset.colors.textColor }} />
                  </span>
                  {preset.name}
                </button>
              )
            })}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <ColorField label="Fundo" value={draft.colors.backgroundColor} onChange={(v) => setColor('backgroundColor', v)} />
            <ColorField label="Texto" value={draft.colors.textColor} onChange={(v) => setColor('textColor', v)} />
            <ColorField label="Destaque" value={draft.colors.accentColor} onChange={(v) => setColor('accentColor', v)} />
            <ColorField label="Texto do destaque" value={draft.colors.accentTextColor} onChange={(v) => setColor('accentTextColor', v)} />
          </div>
        </section>

        {/* Logo */}
        {needs.logo && (
          <section className="grid gap-3">
            <h3 className="text-sm font-bold">Logo (opcional)</h3>
            <ImageUpload
              className="w-32"
              aspect="square"
              shape="rounded"
              previewUrl={draft.logo?.url ?? null}
              onChange={(file, url) => {
                setMediaError(null)
                set({ logo: { url, file } })
              }}
              onRemove={() => set({ logo: null })}
              onError={handleMediaError}
              title="Adicionar logo"
              hint="PNG, JPG ou WEBP"
            />
          </section>
        )}

        {/* Imagen principal */}
        {needs.image && (
          <section className="grid gap-3">
            <h3 className="text-sm font-bold">Foto principal</h3>
            <ImageUpload
              aspect="video"
              shape="rounded"
              previewUrl={draft.image?.url ?? null}
              onChange={(file, url) => {
                setMediaError(null)
                set({ image: { url, file } })
              }}
              onRemove={() => set({ image: null })}
              onError={handleMediaError}
              title="Adicionar foto"
              hint="PNG, JPG ou WEBP, até 5 MB"
            />
          </section>
        )}

        {/* Galería */}
        {maxImages > 0 && (
          <section className="grid gap-3">
            <h3 className="text-sm font-bold">
              Fotos ({draft.images.length}/{maxImages})
            </h3>

            {draft.images.length > 0 && (
              <div className="grid grid-cols-3 gap-2">
                {draft.images.map((img, i) => (
                  <div
                    key={`${img.url}-${i}`}
                    className="relative aspect-square overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-light)]"
                  >
                    <img src={img.url} alt="" className="h-full w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      aria-label="Remover foto"
                      className="absolute right-1 top-1 grid h-7 w-7 place-items-center rounded-full bg-black/60 text-white"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {draft.images.length < maxImages && (
              <GalleryUpload
                title="Adicionar fotos"
                hint={`Até ${maxImages} fotos (PNG, JPG ou WEBP)`}
                onUpload={addImages}
                onError={handleMediaError}
              />
            )}
          </section>
        )}

        {mediaError && (
          <p className="text-xs font-semibold text-[var(--color-danger-text)]">{mediaError}</p>
        )}
      </div>

      {/* Pie */}
      <div className="grid grid-cols-2 gap-3 border-t border-[var(--border-light)] px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3">
        <button
          type="button"
          onClick={onCancel}
          className="h-11 rounded-full border border-[var(--border-light)] text-sm font-bold text-[var(--text-dark)]"
        >
          Cancelar
        </button>
        <button
          type="button"
          onClick={handleApply}
          className="h-11 rounded-full bg-[var(--brand-primary)] text-sm font-bold text-[var(--brand-primary-text)]"
        >
          Aplicar
        </button>
      </div>
    </div>
  )
}
