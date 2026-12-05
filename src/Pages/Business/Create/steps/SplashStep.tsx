import { useEffect, useState } from 'react'
import { Check, ChevronLeft, Pencil } from 'lucide-react'
import type { StepProps } from '@/Shared/components/wizards/BaseWizard'
import {
  SPLASHES,
  SPLASH_DEFAULT_COLORS,
  DEFAULT_SPLASH_KEY,
  type SplashEntry,
} from '@/Shared/components/Splash/splashRegistry'
import SplashConfigurator, {
  selectionToProps,
  type SplashSelection,
} from '@/Shared/components/Splash/SplashConfigurator'
import type { BusinessData } from './BusinessDataStep'

/** Selección de ejemplo con los datos del paso de Identificação.
 *  Solo rellena la foto en los campos que ese splash realmente usa. */
function buildSample(entry: SplashEntry, business?: BusinessData): SplashSelection {
  const photo = business?.photoUrl ?? null
  const category = business?.category?.trim()
  const usesImage = !!entry.needs.image
  const usesImages = (entry.needs.images ?? 0) > 0

  return {
    variant: entry.key,
    colors: SPLASH_DEFAULT_COLORS,
    title: business?.name?.trim() || 'Nome do seu negócio',
    subtitle: 'Bem-vindo(a)! Que bom ter você por aqui.',
    tagline: category ? category.charAt(0).toUpperCase() + category.slice(1) : '',
    logo: null,
    image: photo && usesImage ? { url: photo, file: null } : null,
    images: photo && usesImages ? [{ url: photo, file: null }] : [],
  }
}

/** Repite las fotos disponibles para llenar los huecos (solo en las vistas previas de ejemplo) */
function fillImages(urls: string[], count: number): string[] {
  if (urls.length === 0 || urls.length >= count) return urls
  return Array.from({ length: count }, (_, i) => urls[i % urls.length])
}

export default function SplashStep({
  value,
  onChange,
  data,
  onNext,
  onBack,
}: StepProps<SplashSelection | null>) {
  const business = data.business as BusinessData | undefined

  const [chosen, setChosen] = useState<SplashSelection | null>(value ?? null)
  const [configuring, setConfiguring] = useState(false)
  const [index, setIndex] = useState(() => {
    const startKey = value?.variant ?? DEFAULT_SPLASH_KEY
    return Math.max(0, SPLASHES.findIndex((s) => s.key === startKey))
  })

  useEffect(() => {
    onChange(chosen, chosen !== null)
  }, [chosen, onChange])

  const entry = SPLASHES[index]
  const Splash = entry.component
  const isChosen = chosen?.variant === entry.key

  // Si es el elegido se muestra su configuración; si no, un ejemplo con datos del negocio
  const selection = isChosen && chosen ? chosen : buildSample(entry, business)
  const baseProps = selectionToProps(selection)
  const props = isChosen
    ? baseProps
    : { ...baseProps, images: fillImages(baseProps.images ?? [], entry.needs.images ?? 0) }

  const next = () => setIndex((i) => (i + 1) % SPLASHES.length)

  return (
    <div className="fixed inset-0 z-[60] mx-auto max-w-[var(--app-max-width)] overflow-hidden bg-black">
      {/* Splash a pantalla completa, tal como se verá al final */}
      <div key={entry.key} className="h-full animate-splash-rise">
        <Splash {...props} />
      </div>

      {/* Volver al paso anterior */}
      <button
        type="button"
        onClick={() => onBack?.()}
        aria-label="Voltar"
        className="absolute left-4 top-[calc(1rem+env(safe-area-inset-top))] z-10 grid h-10 w-10 place-items-center rounded-full bg-black/40 text-white backdrop-blur-md"
      >
        <ChevronLeft size={22} />
      </button>

      {/* Pie semitransparente: deja ver el splash por detrás */}
      <div className="absolute inset-x-0 bottom-0 z-10 rounded-t-3xl bg-black/45 px-5 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] text-white backdrop-blur-md">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="flex flex-wrap items-center gap-2 text-sm font-bold">
              {entry.label}
              {isChosen && (
                <>
                  <span className="flex items-center gap-1 rounded-full bg-[var(--brand-primary)] px-2 py-0.5 text-[11px] font-bold text-[var(--brand-primary-text)]">
                    <Check size={12} strokeWidth={3} />
                    Escolhido
                  </span>
                  <button
                    type="button"
                    onClick={() => setConfiguring(true)}
                    className="flex items-center gap-1 rounded-full border border-white/40 px-2 py-0.5 text-[11px] font-semibold"
                  >
                    <Pencil size={11} />
                    Editar
                  </button>
                </>
              )}
            </p>
            <p className="text-xs opacity-80">{entry.description}</p>
          </div>
          <span className="shrink-0 rounded-full bg-white/15 px-2.5 py-1 text-xs font-semibold">
            {index + 1}/{SPLASHES.length}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={next}
            className="h-11 rounded-full border border-white/40 text-sm font-bold transition active:scale-[.98]"
          >
            Seguinte
          </button>

          {isChosen ? (
            <button
              type="button"
              onClick={() => onNext?.()}
              className="h-11 rounded-full bg-[var(--brand-primary)] text-sm font-bold text-[var(--brand-primary-text)] transition active:scale-[.98]"
            >
              Continuar
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setConfiguring(true)}
              className="h-11 rounded-full bg-[var(--brand-primary)] text-sm font-bold text-[var(--brand-primary-text)] transition active:scale-[.98]"
            >
              Escolher
            </button>
          )}
        </div>
      </div>

      {/* Página de configuración superpuesta */}
      {configuring && (
        <SplashConfigurator
          key={entry.key}
          entry={entry}
          initial={selection}
          onApply={(s) => {
            setChosen(s)
            setConfiguring(false)
          }}
          onCancel={() => setConfiguring(false)}
        />
      )}
    </div>
  )
}
