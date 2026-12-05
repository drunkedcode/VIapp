import { useEffect, useState } from 'react'
import { SplashFrame, SplashCta, SAFE_PADDING, type SplashColors } from '../base/SplashFrame'

export interface SplashCarouselProps extends SplashColors {
  title: string
  subtitle?: string
  /** Fotos de fondo que se alternan con un fundido */
  images?: string[]
  logoUrl?: string | null
  /** Milisegundos entre fotos (por defecto 3500) */
  intervalMs?: number
  ctaLabel?: string
  onContinue?: () => void
}

/** Fotos de fondo que cambian solas, con puntos indicadores */
export default function SplashCarousel({
  title,
  subtitle,
  images = [],
  logoUrl,
  intervalMs = 3500,
  ctaLabel,
  onContinue,
  ...colors
}: SplashCarouselProps) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (images.length < 2) return
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return

    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % images.length)
    }, intervalMs)
    return () => clearInterval(timer)
  }, [images.length, intervalMs])

  return (
    <SplashFrame {...colors}>
      {images.map((src, i) => (
        <img
          key={`${src}-${i}`}
          src={src}
          alt=""
          className={`absolute inset-0 -z-10 h-full w-full object-cover transition-opacity duration-700 ${
            i === index ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: 'linear-gradient(to top, var(--splash-bg) 8%, transparent 75%)',
        }}
      />

      <div className={`flex flex-1 flex-col justify-end gap-3 ${SAFE_PADDING}`}>
        {logoUrl && (
          <img
            src={logoUrl}
            alt={title}
            className="h-16 w-16 rounded-2xl border-2 border-[var(--splash-accent)] bg-white object-cover"
          />
        )}
        <h1 className="text-4xl font-extrabold leading-tight text-[var(--splash-fg)]">
          {title}
        </h1>
        {subtitle && <p className="max-w-sm text-base opacity-90">{subtitle}</p>}

        {images.length > 1 && (
          <div className="flex gap-2" aria-hidden="true">
            {images.map((src, i) => (
              <span
                key={`${src}-dot-${i}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === index
                    ? 'w-6 bg-[var(--splash-accent)]'
                    : 'w-1.5 bg-[var(--splash-fg)] opacity-40'
                }`}
              />
            ))}
          </div>
        )}

        <div className="mt-3">
          <SplashCta label={ctaLabel} onClick={onContinue} />
        </div>
      </div>
    </SplashFrame>
  )
}
