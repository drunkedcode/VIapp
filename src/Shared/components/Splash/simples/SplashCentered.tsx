import { SplashFrame, SplashCta, SAFE_PADDING, type SplashColors } from '../base/SplashFrame'

export interface SplashCenteredProps extends SplashColors {
  title: string
  subtitle?: string
  logoUrl?: string | null
  ctaLabel?: string
  onContinue?: () => void
}

/** Todo centrado: logo opcional, nombre, línea de acento y subtítulo */
export default function SplashCentered({
  title,
  subtitle,
  logoUrl,
  ctaLabel,
  onContinue,
  ...colors
}: SplashCenteredProps) {
  return (
    <SplashFrame {...colors}>
      <div className={`flex flex-1 flex-col ${SAFE_PADDING}`}>
        <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
          {logoUrl && (
            <img
              src={logoUrl}
              alt={title}
              className="h-24 w-24 rounded-full border-4 border-[var(--splash-accent)] object-cover"
            />
          )}
          <h1 className="text-3xl font-extrabold leading-tight text-[var(--splash-fg)]">
            {title}
          </h1>
          <span className="h-1 w-12 rounded-full bg-[var(--splash-accent)]" />
          {subtitle && <p className="max-w-xs text-base opacity-80">{subtitle}</p>}
        </div>
        <SplashCta label={ctaLabel} onClick={onContinue} />
      </div>
    </SplashFrame>
  )
}
