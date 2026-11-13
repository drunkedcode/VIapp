import { SplashFrame, SplashCta, SAFE_PADDING, type SplashColors } from '../base/SplashFrame'

export interface SplashCollageProps extends SplashColors {
  title: string
  subtitle?: string
  /** Hasta 3 fotos: una alta a la izquierda y dos pequeñas a la derecha */
  images?: string[]
  logoUrl?: string | null
  ctaLabel?: string
  onContinue?: () => void
}

const SLOTS = ['row-span-2', '', ''] as const

/** Collage de fotos arriba y el nombre debajo */
export default function SplashCollage({
  title,
  subtitle,
  images = [],
  logoUrl,
  ctaLabel,
  onContinue,
  ...colors
}: SplashCollageProps) {
  return (
    <SplashFrame {...colors}>
      <div className={`flex flex-1 flex-col gap-6 ${SAFE_PADDING}`}>
        <div className="grid h-[42dvh] shrink-0 grid-cols-2 grid-rows-2 gap-2">
          {SLOTS.map((span, i) => (
            <div
              key={i}
              className={`overflow-hidden rounded-2xl bg-[var(--splash-accent)] ${span} ${
                images[i] ? '' : 'opacity-30'
              }`}
            >
              {images[i] && (
                <img src={images[i]} alt="" className="h-full w-full object-cover" />
              )}
            </div>
          ))}
        </div>

        <div className="flex flex-1 flex-col justify-between gap-6">
          <div className="flex items-center gap-4">
            {logoUrl && (
              <img
                src={logoUrl}
                alt={title}
                className="h-16 w-16 shrink-0 rounded-2xl border-2 border-[var(--splash-accent)] bg-white object-cover"
              />
            )}
            <div>
              <h1 className="text-3xl font-extrabold leading-tight text-[var(--splash-fg)]">
                {title}
              </h1>
              {subtitle && <p className="mt-1 text-base opacity-80">{subtitle}</p>}
            </div>
          </div>
          <SplashCta label={ctaLabel} onClick={onContinue} />
        </div>
      </div>
    </SplashFrame>
  )
}
