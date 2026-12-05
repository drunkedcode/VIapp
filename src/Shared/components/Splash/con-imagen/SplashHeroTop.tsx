import { SplashFrame, SplashCta, type SplashColors } from '../base/SplashFrame'

export interface SplashHeroTopProps extends SplashColors {
  title: string
  subtitle?: string
  imageUrl?: string | null
  /** Se superpone al borde inferior de la imagen */
  logoUrl?: string | null
  ctaLabel?: string
  onContinue?: () => void
}

/** Imagen grande arriba con borde redondeado; el texto va debajo */
export default function SplashHeroTop({
  title,
  subtitle,
  imageUrl,
  logoUrl,
  ctaLabel,
  onContinue,
  ...colors
}: SplashHeroTopProps) {
  return (
    <SplashFrame {...colors}>
      <div className="relative h-[55dvh] w-full shrink-0">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt=""
            className="h-full w-full rounded-b-[2.5rem] object-cover"
          />
        ) : (
          <div className="h-full w-full rounded-b-[2.5rem] bg-[var(--splash-accent)] opacity-20" />
        )}
        {logoUrl && (
          <img
            src={logoUrl}
            alt={title}
            className="absolute -bottom-10 left-6 h-20 w-20 rounded-2xl border-4 border-[var(--splash-bg)] bg-white object-cover shadow-lg"
          />
        )}
      </div>

      <div
        className={`flex flex-1 flex-col justify-between gap-6 px-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] ${
          logoUrl ? 'pt-14' : 'pt-6'
        }`}
      >
        <div>
          <h1 className="text-3xl font-extrabold leading-tight text-[var(--splash-fg)]">
            {title}
          </h1>
          <span className="mt-3 block h-1 w-12 rounded-full bg-[var(--splash-accent)]" />
          {subtitle && <p className="mt-3 max-w-sm text-base opacity-80">{subtitle}</p>}
        </div>
        <SplashCta label={ctaLabel} onClick={onContinue} />
      </div>
    </SplashFrame>
  )
}
