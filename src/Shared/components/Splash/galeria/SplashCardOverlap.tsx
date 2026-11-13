import { SplashFrame, SplashCta, SAFE_PADDING, type SplashColors } from '../base/SplashFrame'

export interface SplashCardOverlapProps extends SplashColors {
  title: string
  subtitle?: string
  /** La primera va al frente; la 2.ª y 3.ª quedan detrás, inclinadas */
  images?: string[]
  /** Sello sobre la tarjeta del frente */
  logoUrl?: string | null
  ctaLabel?: string
  onContinue?: () => void
}

const BEHIND_ROTATION = ['rotate-[-9deg]', 'rotate-[8deg]']

/** Pila de tarjetas con fotos superpuestas e inclinadas */
export default function SplashCardOverlap({
  title,
  subtitle,
  images = [],
  logoUrl,
  ctaLabel,
  onContinue,
  ...colors
}: SplashCardOverlapProps) {
  const [front, ...rest] = images
  const behind = rest.slice(0, 2)

  return (
    <SplashFrame {...colors}>
      <div className={`flex flex-1 flex-col ${SAFE_PADDING}`}>
        <div className="flex flex-1 flex-col items-center justify-center gap-10 text-center">
          <div className="relative h-72 w-56">
            {BEHIND_ROTATION.map((rotation, i) => (
              <div
                key={rotation}
                className={`absolute inset-0 overflow-hidden rounded-2xl border-4 border-[var(--splash-bg)] bg-[var(--splash-accent)] shadow-lg ${rotation} ${
                  behind[i] ? '' : 'opacity-40'
                }`}
              >
                {behind[i] && (
                  <img src={behind[i]} alt="" className="h-full w-full object-cover" />
                )}
              </div>
            ))}

            <div className="absolute inset-0 overflow-hidden rounded-2xl border-4 border-[var(--splash-bg)] bg-[var(--splash-accent)] shadow-2xl">
              {front && <img src={front} alt="" className="h-full w-full object-cover" />}
            </div>

            {logoUrl && (
              <img
                src={logoUrl}
                alt={title}
                className="absolute -bottom-6 -left-4 h-16 w-16 rounded-2xl border-4 border-[var(--splash-bg)] bg-white object-cover shadow-lg"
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
