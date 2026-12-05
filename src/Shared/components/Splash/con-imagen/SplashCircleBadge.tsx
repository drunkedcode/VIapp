import { SplashFrame, SplashCta, SAFE_PADDING, type SplashColors } from '../base/SplashFrame'

export interface SplashCircleBadgeProps extends SplashColors {
  title: string
  subtitle?: string
  imageUrl?: string | null
  /** Pequeño sello en la esquina del círculo */
  logoUrl?: string | null
  ctaLabel?: string
  onContinue?: () => void
}

/** Imagen en un gran círculo centrado, con sello de logo y círculo de acento detrás */
export default function SplashCircleBadge({
  title,
  subtitle,
  imageUrl,
  logoUrl,
  ctaLabel,
  onContinue,
  ...colors
}: SplashCircleBadgeProps) {
  return (
    <SplashFrame {...colors}>
      <div className={`flex flex-1 flex-col ${SAFE_PADDING}`}>
        <div className="flex flex-1 flex-col items-center justify-center gap-8 text-center">
          <div className="relative h-64 w-64">
            <span className="absolute -right-3 -bottom-3 h-full w-full rounded-full bg-[var(--splash-accent)] opacity-40" />
            <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-[var(--splash-accent)] bg-[var(--splash-accent)]">
              {imageUrl && (
                <img src={imageUrl} alt="" className="h-full w-full object-cover" />
              )}
            </div>
            {logoUrl && (
              <img
                src={logoUrl}
                alt={title}
                className="absolute right-0 bottom-2 h-16 w-16 rounded-full border-4 border-[var(--splash-bg)] bg-white object-cover shadow-lg"
              />
            )}
          </div>

          <div className="flex flex-col items-center gap-2">
            <h1 className="text-3xl font-extrabold leading-tight text-[var(--splash-fg)]">
              {title}
            </h1>
            {subtitle && <p className="max-w-xs text-base opacity-80">{subtitle}</p>}
          </div>
        </div>
        <SplashCta label={ctaLabel} onClick={onContinue} />
      </div>
    </SplashFrame>
  )
}
