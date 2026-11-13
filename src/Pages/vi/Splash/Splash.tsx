
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/Shared/store/useAuthStore'
import { useGeoLocationStore } from '@/Shared/store/useGeoLocationStore'

const MIN_SPLASH_TIME = 5000

export default function Splash() {
  const navigate = useNavigate()

  const fetchAuth = useAuthStore((s) => s.fetchAuth)
  const initLocation = useGeoLocationStore((s) => s.initLocation)
  const currentNeighborhood = useGeoLocationStore((s) => s.currentNeighborhood)
  const isTracking = useGeoLocationStore((s) => s.isTracking)
  const permissionDenied = useGeoLocationStore((s) => s.permissionDenied)

  useEffect(() => {
    let isMounted = true
    let redirectTimer: ReturnType<typeof setTimeout> | undefined

    const startTime = Date.now()

    const bootstrapSequence = async () => {
      console.log('[SPLASH] 1. Obteniendo ubicación...')
      await initLocation()

      console.log('[SPLASH] 2. Verificando sesión...')
      try {
        await fetchAuth()
      } catch (error) {
        console.error('[SPLASH] Error en auth:', error)
      }

      const elapsedTime = Date.now() - startTime
      const remainingTime = Math.max(0, MIN_SPLASH_TIME - elapsedTime)

      redirectTimer = setTimeout(() => {
        if (!isMounted) return

        const isAuthenticated = useAuthStore.getState().isAuthenticated

        console.log('[SPLASH] 3. Redirigiendo... Autenticado:', isAuthenticated)

        navigate(isAuthenticated ? '/feed' : '/login', { replace: true })
      }, remainingTime)
    }

    bootstrapSequence()

    return () => {
      isMounted = false
      if (redirectTimer) clearTimeout(redirectTimer)
    }
  }, [initLocation, fetchAuth, navigate])

  const getNeighborhoodText = () => {
    if (currentNeighborhood) return currentNeighborhood
    if (permissionDenied) return 'Localização desativada'
    if (isTracking) return 'Localizando bairro...'
    return 'Buscando localização...'
  }

  return (
    <main
      className="relative isolate flex min-h-[100dvh] flex-col overflow-hidden bg-[#070A18] pt-[env(safe-area-inset-top)]"
      style={{
        background: `
          radial-gradient(ellipse at 50% 0%, #191947 0%, transparent 55%),
          linear-gradient(180deg, #10132D 0%, #070A18 70%, #050713 100%)
        `,
      }}
    >
      {/* LUZ AMBIENTAL */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_25%,rgba(91,65,190,0.20),transparent_65%)]" />

      {/* SKYLINE */}
      <div className="pointer-events-none absolute left-0 top-0 h-[270px] w-full overflow-hidden">
        <svg
          viewBox="0 0 480 210"
          preserveAspectRatio="xMidYMax slice"
          className="absolute bottom-0 left-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="splashSkylineFade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#24234E" />
              <stop offset="65%" stopColor="#151831" />
              <stop offset="100%" stopColor="#090C1C" />
            </linearGradient>

            <linearGradient id="splashSkylineLight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#55518E" stopOpacity=".38" />
              <stop offset="100%" stopColor="#101329" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="splashSkylineBottom" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0A0D1D" stopOpacity="0" />
              <stop offset="100%" stopColor="#0A0D1D" stopOpacity="1" />
            </linearGradient>
          </defs>

          {/* RESPLANDOR */}
          <ellipse
            cx="240"
            cy="155"
            rx="250"
            ry="85"
            fill="url(#splashSkylineLight)"
          />

          {/* EDIFICIOS DEL FONDO */}
          <path
            fill="#242342"
            opacity=".85"
            d="
              M0 210 V117 H12 V91 H20 V117 H32 V140
              H43 V75 H55 V140 H66 V106 H79 V145
              H91 V82 H103 V132 H116 V105 H128 V148
              H141 V66 H153 V135 H165 V110 H180 V150
              H193 V91 H207 V138 H220 V116 H234 V150
              H247 V74 H260 V139 H273 V106 H287 V150
              H300 V87 H315 V139 H327 V112 H340 V153
              H352 V73 H365 V137 H378 V101 H390 V147
              H402 V82 H416 V138 H430 V107 H443 V151
              H455 V75 H468 V135 H480 V210 Z
            "
          />

          {/* EDIFICIOS PRINCIPALES */}
          <path
            fill="url(#splashSkylineFade)"
            d="
              M0 210 V150 H17 V126 H24 V150 H32 V210
              M40 210 V108 H53 V88 H60 V108 H69 V210
              M77 210 V137 H92 V115 H101 V137 H111 V210
              M118 210 V92 H131 V65 H140 V92 H150 V210
              M157 210 V135 H172 V107 H181 V135 H191 V210
              M199 210 V105 H212 V79 H222 V105 H233 V210
              M240 210 V130 H255 V101 H264 V130 H275 V210
              M282 210 V95 H296 V67 H306 V95 H316 V210
              M324 210 V139 H339 V110 H348 V139 H358 V210
              M366 210 V111 H380 V82 H390 V111 H401 V210
              M409 210 V137 H423 V111 H433 V137 H444 V210
              M452 210 V101 H466 V76 H475 V101 H480 V210 Z
            "
          />

          {/* VENTANAS */}
          <g fill="#B8B5EF" opacity=".38">
            <path d="M43 115h3v5h-3zm7 0h3v5h-3zm0 10h3v5h-3zm-7 0h3v5h-3z" />
            <path d="M120 102h3v5h-3zm7 0h3v5h-3zm0 10h3v5h-3zm-7 0h3v5h-3z" />
            <path d="M160 145h3v5h-3zm7 0h3v5h-3zm0 10h3v5h-3zm-7 0h3v5h-3z" />
            <path d="M284 108h3v5h-3zm7 0h3v5h-3zm0 10h3v5h-3zm-7 0h3v5h-3z" />
            <path d="M368 124h3v5h-3zm7 0h3v5h-3zm0 10h3v5h-3zm-7 0h3v5h-3z" />
            <path d="M454 117h3v5h-3zm7 0h3v5h-3zm0 10h3v5h-3zm-7 0h3v5h-3z" />
          </g>

          {/* FUNDIDO INFERIOR */}
          <rect
            x="0"
            y="155"
            width="480"
            height="55"
            fill="url(#splashSkylineBottom)"
          />
        </svg>
      </div>

      {/* BRAND */}
      <section className="relative z-10 flex shrink-0 flex-col items-center pt-[max(2rem,6vh)]">
        <div className="flex items-center justify-center gap-2.5">
          <img
            src="/vi-logo-master-1024.png"
            alt="VI"
            width="92"
            height="92"
            className="h-[92px] w-[92px] animate-splash-pop object-contain drop-shadow-[0_3px_12px_rgba(255,199,0,.16)]"
          />

          <img
            src="/vi-wordmark.svg"
            alt="VI"
            width="90"
            className="w-[90px] animate-splash-rise object-contain"
            style={{ animationDelay: '0.35s' }}
          />
        </div>

        <p
          className="mt-3 animate-splash-rise text-center text-[16px] font-medium tracking-tight text-white"
          style={{ animationDelay: '0.8s' }}
        >
          O bairro acontece{' '}
          <span className="font-bold text-[#FFC700]">aqui.</span>
        </p>

        {/* ONDA AMARILLA */}
        <svg
          viewBox="0 0 280 22"
          className="mt-1 h-[19px] w-[230px] animate-splash-rise"
          fill="none"
          aria-hidden="true"
          style={{ animationDelay: '1s' }}
        >
          <path
            d="M3 17 C75 -1 205 -1 277 15"
            stroke="#FFC700"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </section>

      {/* CONTENIDO CENTRAL */}
      <section className="relative z-10 flex flex-1 flex-col items-center justify-center px-6">
        <div
          className="h-px w-24 animate-splash-rise bg-gradient-to-r from-transparent via-white/20 to-transparent"
          style={{ animationDelay: '1.2s' }}
        />

        <p
          className="mt-5 animate-splash-rise text-center text-xs font-semibold uppercase tracking-[0.28em] text-white/40"
          style={{ animationDelay: '1.3s' }}
        >
          Sua cidade. Sua comunidade.
        </p>
      </section>

      {/* LOCALIZACIÓN CENTRADA */}
      <div className="relative z-10 mb-5 flex w-full justify-center px-4">
        <div
          className="flex min-w-[230px] animate-splash-rise flex-col items-center gap-2 rounded-2xl border border-white/[0.13] bg-white/[0.06] px-6 py-4 text-center text-white shadow-[0_5px_25px_rgba(0,0,0,.18)] backdrop-blur-md"
          style={{ animationDelay: '1.5s' }}
        >
          <svg
            viewBox="0 0 24 24"
            className={`h-6 w-6 fill-none stroke-[#FFC700] stroke-2 ${
              !currentNeighborhood && isTracking ? 'animate-pulse' : ''
            }`}
            aria-hidden="true"
          >
            <path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11z" />
            <circle cx="12" cy="10" r="2.5" fill="#FFC700" />
          </svg>

          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
            Você está em
          </span>

          <span className="text-sm font-bold tracking-wide text-white">
            {getNeighborhoodText()}
          </span>
        </div>
      </div>

      {/* POWERED BY */}
      <footer className="relative z-10 mb-[calc(1.25rem+env(safe-area-inset-bottom))] flex w-full justify-center">
        <p
          className="animate-splash-rise text-[10px] font-medium tracking-[0.18em] text-white/35"
          style={{ animationDelay: '1.7s' }}
        >
          POWERED BY{' '}
          <span className="font-bold text-[#FFC700]/75">
            DRUNKED-CODE
          </span>
        </p>
      </footer>

      {/* ANIMACIONES */}
      <style>{`
        @keyframes splash-pop {
          from { opacity: 0; transform: scale(0.82); }
          to { opacity: 1; transform: none; }
        }

        .animate-splash-pop {
          animation: splash-pop 0.7s ease-out both;
        }

        @keyframes splash-rise {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: none; }
        }

        .animate-splash-rise {
          animation: splash-rise 0.6s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-splash-pop,
          .animate-splash-rise {
            animation: none !important;
          }
        }
      `}</style>
    </main>
  )
}
