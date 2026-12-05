import type { CSSProperties, ReactNode } from 'react'
import { ChevronRight } from 'lucide-react'

/** Colores que cualquier splash acepta por props (cualquier valor CSS) */
export interface SplashColors {
  /** Fondo de la pantalla */
  backgroundColor?: string
  /** Texto principal */
  textColor?: string
  /** Detalles, líneas y botón */
  accentColor?: string
  /** Texto que va encima del color de acento */
  accentTextColor?: string
}

const DEFAULTS: Required<SplashColors> = {
  backgroundColor: '#0F172A',
  textColor: '#FFFFFF',
  accentColor: '#FFC700',
  accentTextColor: '#0F172A',
}

/** Padding con zona segura (notch y barra inferior) para el contenido */
export const SAFE_PADDING =
  'px-6 pt-[calc(2rem+env(safe-area-inset-top))] pb-[calc(1.5rem+env(safe-area-inset-bottom))]'

interface SplashFrameProps extends SplashColors {
  children: ReactNode
  className?: string
}

/** Pantalla completa: aplica los colores como variables --splash-* para los hijos */
export function SplashFrame({
  backgroundColor = DEFAULTS.backgroundColor,
  textColor = DEFAULTS.textColor,
  accentColor = DEFAULTS.accentColor,
  accentTextColor = DEFAULTS.accentTextColor,
  children,
  className = '',
}: SplashFrameProps) {
  const style = {
    '--splash-bg': backgroundColor,
    '--splash-fg': textColor,
    '--splash-accent': accentColor,
    '--splash-accent-fg': accentTextColor,
    background: 'var(--splash-bg)',
    color: 'var(--splash-fg)',
  } as CSSProperties

  return (
    <div
      style={style}
      className={`relative isolate flex min-h-[100dvh] w-full flex-col overflow-hidden ${className}`}
    >
      {children}
    </div>
  )
}

interface SplashCtaProps {
  label?: string
  onClick?: () => void
}

/** Botón de continuar. Si no hay onClick, no se muestra (útil en vistas previas) */
export function SplashCta({ label = 'Continuar', onClick }: SplashCtaProps) {
  if (!onClick) return null

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--splash-accent)] px-6 text-base font-bold text-[var(--splash-accent-fg)] shadow-lg transition active:scale-[.98]"
    >
      {label}
      <ChevronRight size={20} strokeWidth={2.6} />
    </button>
  )
}
