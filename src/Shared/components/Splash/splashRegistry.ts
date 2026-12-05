import type { ComponentType } from 'react'
import type { SplashColors } from './base/SplashFrame'

import SplashCentered from './simples/SplashCentered'
import SplashTypographic from './simples/SplashTypographic'
import SplashMonogram from './simples/SplashMonogram'

import SplashHeroTop from './con-imagen/SplashHeroTop'
import SplashFullBleed from './con-imagen/SplashFullBleed'
import SplashSplitDiagonal from './con-imagen/SplashSplitDiagonal'
import SplashCircleBadge from './con-imagen/SplashCircleBadge'

import SplashCardOverlap from './galeria/SplashCardOverlap'
import SplashCollage from './galeria/SplashCollage'
import SplashCarousel from './galeria/SplashCarousel'

export type SplashKey =
  | 'centered'
  | 'typographic'
  | 'monogram'
  | 'hero-top'
  | 'full-bleed'
  | 'split-diagonal'
  | 'circle-badge'
  | 'card-overlap'
  | 'collage'
  | 'carousel'

export type SplashGroup = 'simples' | 'con-imagen' | 'galeria'

/** Todo lo que un splash puede recibir. Cada splash usa solo lo que necesita. */
export interface SplashConfig extends SplashColors {
  title: string
  subtitle?: string
  tagline?: string
  logoUrl?: string | null
  imageUrl?: string | null
  images?: string[]
  ctaLabel?: string
  onContinue?: () => void
}

/** Qué campos debe mostrar el formulario de configuración para este splash */
export interface SplashNeeds {
  subtitle?: boolean
  tagline?: boolean
  logo?: boolean
  /** Una imagen principal */
  image?: boolean
  /** Máximo de fotos de la galería (ausente = no usa) */
  images?: number
}

export interface SplashEntry {
  key: SplashKey
  label: string
  description: string
  group: SplashGroup
  component: ComponentType<SplashConfig>
  needs: SplashNeeds
}

/** Colores iniciales al elegir un splash (los mismos que usa SplashFrame por defecto) */
export const SPLASH_DEFAULT_COLORS: Required<SplashColors> = {
  backgroundColor: '#0F172A',
  textColor: '#FFFFFF',
  accentColor: '#FFC700',
  accentTextColor: '#0F172A',
}

/** Splash que se muestra primero (uno simple) */
export const DEFAULT_SPLASH_KEY: SplashKey = 'centered'

export const SPLASHES: SplashEntry[] = [
  {
    key: 'centered',
    label: 'Centralizado',
    description: 'Logo, nome e frase no centro. Simples e elegante.',
    group: 'simples',
    component: SplashCentered,
    needs: { subtitle: true, logo: true },
  },
  {
    key: 'typographic',
    label: 'Tipográfico',
    description: 'Só texto: o nome do negócio em letras enormes.',
    group: 'simples',
    component: SplashTypographic,
    needs: { subtitle: true, tagline: true },
  },
  {
    key: 'monogram',
    label: 'Monograma',
    description: 'Círculo com o logo ou a inicial do nome.',
    group: 'simples',
    component: SplashMonogram,
    needs: { subtitle: true, logo: true },
  },
  {
    key: 'hero-top',
    label: 'Imagem no topo',
    description: 'Foto grande no topo e o nome logo abaixo.',
    group: 'con-imagen',
    component: SplashHeroTop,
    needs: { subtitle: true, image: true, logo: true },
  },
  {
    key: 'full-bleed',
    label: 'Tela cheia',
    description: 'A foto ocupa toda a tela, com o texto por cima.',
    group: 'con-imagen',
    component: SplashFullBleed,
    needs: { subtitle: true, tagline: true, image: true },
  },
  {
    key: 'split-diagonal',
    label: 'Diagonal',
    description: 'Foto cortada em diagonal com faixa de destaque.',
    group: 'con-imagen',
    component: SplashSplitDiagonal,
    needs: { subtitle: true, tagline: true, image: true },
  },
  {
    key: 'circle-badge',
    label: 'Círculo',
    description: 'Foto num grande círculo com selo do logo.',
    group: 'con-imagen',
    component: SplashCircleBadge,
    needs: { subtitle: true, image: true, logo: true },
  },
  {
    key: 'card-overlap',
    label: 'Cartões',
    description: 'Pilha de fotos inclinadas, como cartões.',
    group: 'galeria',
    component: SplashCardOverlap,
    needs: { subtitle: true, logo: true, images: 3 },
  },
  {
    key: 'collage',
    label: 'Colagem',
    description: 'Mosaico de até 3 fotos e o nome embaixo.',
    group: 'galeria',
    component: SplashCollage,
    needs: { subtitle: true, logo: true, images: 3 },
  },
  {
    key: 'carousel',
    label: 'Carrossel',
    description: 'Fotos de fundo que mudam sozinhas.',
    group: 'galeria',
    component: SplashCarousel,
    needs: { subtitle: true, logo: true, images: 4 },
  },
]

export function getSplash(key: SplashKey): SplashEntry | undefined {
  return SPLASHES.find((s) => s.key === key)
}
