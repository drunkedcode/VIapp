import { SplashFrame, SplashCta, SAFE_PADDING, type SplashColors } from '../base/SplashFrame'

export interface SplashFullBleedProps extends SplashColors {
  title: string
  subtitle?: string
  /** Etiqueta pequeña sobre el título (ej: categoría) */
  tagline?: string
  imageUrl?: string | null
  ctaLabel?: string
  onContinue?: () => void
}

/** Imagen a pantalla completa con degradado hacia el color de fondo */
export default function SplashFullBleed({
  title,
  subtitle,
  tagline,
  imageUrl,
  ctaLabel,
  onContinue,
  ...colors
}: SplashFullBleedProps) {
  return (
    <SplashFrame {...colors}>
      {imageUrl && (
        <img
          src={imageUrl}
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
      )}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(to top, var(--splash-bg) 8%, transparent 75%)',
        }}
      />

      <div className={`flex flex-1 flex-col justify-end gap-3 ${SAFE_PADDING}`}>
        {tagline && (
          <span className="w-fit rounded-full bg-[var(--splash-accent)] px-3 py-1 text-xs font-bold text-[var(--splash-accent-fg)]">
            {tagline}
          </span>
        )}
        <h1 className="text-4xl font-extrabold leading-tight text-[var(--splash-fg)]">
          {title}
        </h1>
        {subtitle && <p className="max-w-sm text-base opacity-90">{subtitle}</p>}
        <div className="mt-3">
          <SplashCta label={ctaLabel} onClick={onContinue} />
        </div>
      </div>
    </SplashFrame>
  )
}
