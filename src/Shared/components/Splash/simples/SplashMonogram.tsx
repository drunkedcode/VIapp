import { SplashFrame, SplashCta, SAFE_PADDING, type SplashColors } from '../base/SplashFrame'

export interface SplashMonogramProps extends SplashColors {
  title: string
  subtitle?: string
  /** Si no hay logo, se muestra la inicial del nombre */
  logoUrl?: string | null
  ctaLabel?: string
  onContinue?: () => void
}

/** Círculo con logo o inicial, rodeado de anillos decorativos */
export default function SplashMonogram({
  title,
  subtitle,
  logoUrl,
  ctaLabel,
  onContinue,
  ...colors
}: SplashMonogramProps) {
  const initial = title.trim().charAt(0).toUpperCase() || '?'

  return (
    <SplashFrame {...colors}>
      <div className={`flex flex-1 flex-col ${SAFE_PADDING}`}>
        <div className="flex flex-1 flex-col items-center justify-center gap-8 text-center">
          <div className="relative grid h-48 w-48 place-items-center">
            <span className="absolute inset-0 rounded-full border border-[var(--splash-accent)] opacity-30" />
            <span className="absolute inset-4 rounded-full border border-[var(--splash-accent)] opacity-60" />
            <div className="grid h-32 w-32 place-items-center overflow-hidden rounded-full bg-[var(--splash-accent)] text-[var(--splash-accent-fg)]">
              {logoUrl ? (
                <img src={logoUrl} alt={title} className="h-full w-full object-cover" />
              ) : (
                <span className="text-6xl font-black">{initial}</span>
              )}
            </div>
          </div>

          <div className="flex flex-col items-center gap-2">
            <h1 className="text-2xl font-extrabold tracking-wide text-[var(--splash-fg)]">
              {title}
            </h1>
            {subtitle && <p className="max-w-xs text-sm opacity-80">{subtitle}</p>}
          </div>
        </div>
        <SplashCta label={ctaLabel} onClick={onContinue} />
      </div>
    </SplashFrame>
  )
}
