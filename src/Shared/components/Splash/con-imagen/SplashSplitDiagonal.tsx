import { SplashFrame, SplashCta, type SplashColors } from '../base/SplashFrame'

export interface SplashSplitDiagonalProps extends SplashColors {
  title: string
  subtitle?: string
  /** Etiqueta pequeña sobre el título (ej: categoría) */
  tagline?: string
  imageUrl?: string | null
  ctaLabel?: string
  onContinue?: () => void
}

/** Imagen arriba cortada en diagonal, con una franja de acento detrás */
export default function SplashSplitDiagonal({
  title,
  subtitle,
  tagline,
  imageUrl,
  ctaLabel,
  onContinue,
  ...colors
}: SplashSplitDiagonalProps) {
  return (
    <SplashFrame {...colors}>
      <div className="relative h-[52dvh] w-full shrink-0">
        {/* Franja de acento: asoma por debajo del corte de la imagen */}
        <div
          className="absolute inset-0 bg-[var(--splash-accent)]"
          style={{ clipPath: 'polygon(0 0, 100% 0, 100% 93%, 0 100%)' }}
        />
        <div
          className="absolute inset-0 bg-[var(--splash-accent)]"
          style={{ clipPath: 'polygon(0 0, 100% 0, 100% 85%, 0 93%)' }}
        >
          {imageUrl && (
            <img src={imageUrl} alt="" className="h-full w-full object-cover" />
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-6 px-6 pt-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
        <div>
          {tagline && (
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-[var(--splash-accent)]">
              {tagline}
            </p>
          )}
          <h1 className="text-4xl font-black leading-[1] tracking-tight text-[var(--splash-fg)]">
            {title}
          </h1>
          {subtitle && <p className="mt-3 max-w-sm text-base opacity-80">{subtitle}</p>}
        </div>
        <SplashCta label={ctaLabel} onClick={onContinue} />
      </div>
    </SplashFrame>
  )
}
