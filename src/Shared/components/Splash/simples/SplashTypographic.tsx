import { SplashFrame, SplashCta, SAFE_PADDING, type SplashColors } from '../base/SplashFrame'

export interface SplashTypographicProps extends SplashColors {
  title: string
  subtitle?: string
  /** Texto pequeño superior (ej: categoría o "Desde 1998") */
  tagline?: string
  ctaLabel?: string
  onContinue?: () => void
}

/** Solo tipografía: nombre enorme alineado a la izquierda */
export default function SplashTypographic({
  title,
  subtitle,
  tagline,
  ctaLabel,
  onContinue,
  ...colors
}: SplashTypographicProps) {
  return (
    <SplashFrame {...colors}>
      <div className={`flex flex-1 flex-col justify-between gap-8 ${SAFE_PADDING}`}>
        {tagline ? (
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--splash-accent)]">
            {tagline}
          </p>
        ) : (
          <span />
        )}

        <div>
          <h1 className="break-words text-5xl font-black leading-[0.95] tracking-tight text-[var(--splash-fg)]">
            {title}
          </h1>
          <span className="mt-5 block h-1.5 w-16 rounded-full bg-[var(--splash-accent)]" />
          {subtitle && <p className="mt-4 max-w-xs text-base opacity-80">{subtitle}</p>}
        </div>

        <SplashCta label={ctaLabel} onClick={onContinue} />
      </div>
    </SplashFrame>
  )
}
