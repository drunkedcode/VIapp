
import { useEffect, useRef, useState } from 'react'
import { BrowserQRCodeReader, type IScannerControls } from '@zxing/browser'
import { Camera as CameraIcon, RefreshCw, X, ScanLine, CheckCircle2 } from 'lucide-react'

type ScannerStatus = 'loading' | 'scanning' | 'success' | 'error'

export default function Camera() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const controlsRef = useRef<IScannerControls | null>(null)
  const detectedRef = useRef(false)

  const [status, setStatus] = useState<ScannerStatus>('loading')
  const [qrContent, setQrContent] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const reader = new BrowserQRCodeReader()
    let cancelled = false

    detectedRef.current = false
    setStatus('loading')
    setQrContent('')
    setErrorMessage('')

    const startScanner = async () => {
      try {
        const video = videoRef.current

        if (!video) return

        const controls = await reader.decodeFromConstraints(
          {
            audio: false,
            video: {
              facingMode: { ideal: 'environment' },
            },
          },
          video,
          (result) => {
            if (!result || detectedRef.current || cancelled) return

            detectedRef.current = true

            const content = result.getText()

            setQrContent(content)
            setStatus('success')

            controlsRef.current?.stop()
          },
        )

        if (cancelled) {
          controls.stop()
          return
        }

        controlsRef.current = controls
        setStatus('scanning')
      } catch (error) {
        if (cancelled) return

        console.error('Erro ao iniciar câmera:', error)

        if (
          error instanceof DOMException &&
          error.name === 'NotAllowedError'
        ) {
          setErrorMessage(
            'Permita o acesso à câmera nas configurações do navegador para continuar.',
          )
        } else if (
          error instanceof DOMException &&
          error.name === 'NotFoundError'
        ) {
          setErrorMessage('Nenhuma câmera foi encontrada neste dispositivo.')
        } else {
          setErrorMessage(
            'Não foi possível iniciar a câmera. Verifique as permissões e tente novamente.',
          )
        }

        setStatus('error')
      }
    }

    startScanner()

    return () => {
      cancelled = true
      controlsRef.current?.stop()
      controlsRef.current = null
    }
  }, [attempt])

  const handleRetry = () => {
    controlsRef.current?.stop()
    setAttempt((current) => current + 1)
  }

  const handleClose = () => {
    window.history.back()
  }

  return (
    <main className="flex min-h-[calc(100dvh-8rem)] flex-col bg-gray-950 text-white">
      <header className="flex items-center justify-between px-5 py-5">
        <div>
          <h1 className="text-xl font-bold">Escanear QR Code</h1>
          <p className="mt-1 text-sm text-gray-400">
            Encontre um negócio com a câmera
          </p>
        </div>

        <button
          type="button"
          onClick={handleClose}
          aria-label="Fechar scanner"
          className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
        >
          <X size={21} />
        </button>
      </header>

      <section className="flex flex-1 flex-col items-center justify-center px-5 pb-8">
        <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl bg-gray-900">
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            className={`h-full w-full object-cover ${
              status === 'error' ? 'hidden' : ''
            }`}
          />

          {status === 'loading' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <CameraIcon size={42} className="text-yellow-400" />
              <p className="text-sm text-gray-300">
                Iniciando câmera...
              </p>
            </div>
          )}

          {status === 'scanning' && (
            <>
              <div className="absolute inset-0 bg-black/20" />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative aspect-square w-[68%] rounded-3xl border-2 border-yellow-400 shadow-[0_0_0_999px_rgba(0,0,0,0.35)]">
                  <div className="absolute left-1/2 top-0 h-0.5 w-3/4 -translate-x-1/2 animate-pulse bg-yellow-400 shadow-[0_0_12px_#facc15]" />
                </div>
              </div>

              <div className="absolute bottom-5 left-0 right-0 flex justify-center">
                <span className="rounded-full bg-black/60 px-4 py-2 text-xs font-medium text-white backdrop-blur">
                  Posicione o QR Code dentro da moldura
                </span>
              </div>
            </>
          )}

          {status === 'success' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gray-950/95 p-6 text-center">
              <CheckCircle2 size={54} className="text-yellow-400" />

              <h2 className="text-lg font-bold">QR Code detectado!</h2>

              <p className="max-w-full break-all text-sm text-gray-300">
                {qrContent}
              </p>

              <p className="text-xs text-gray-500">
                Vamos conectar este código ao perfil do negócio na próxima etapa.
              </p>

              <button
                type="button"
                onClick={handleRetry}
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-yellow-400 px-5 py-3 text-sm font-bold text-gray-950 transition hover:bg-yellow-300"
              >
                <RefreshCw size={17} />
                Escanear novamente
              </button>
            </div>
          )}

          {status === 'error' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-7 text-center">
              <CameraIcon size={48} className="text-yellow-400" />

              <h2 className="text-lg font-bold">
                Câmera indisponível
              </h2>

              <p className="text-sm leading-relaxed text-gray-400">
                {errorMessage}
              </p>

              <button
                type="button"
                onClick={handleRetry}
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-yellow-400 px-5 py-3 text-sm font-bold text-gray-950 transition hover:bg-yellow-300"
              >
                <RefreshCw size={17} />
                Tentar novamente
              </button>
            </div>
          )}
        </div>

        <div className="mt-7 flex max-w-sm items-start gap-3 text-center">
          <ScanLine
            size={21}
            className="mt-0.5 shrink-0 text-yellow-400"
          />

          <p className="text-sm leading-relaxed text-gray-400">
            Aponte a câmera para o código QR de um estabelecimento
            participante do VI. A leitura será feita automaticamente.
          </p>
        </div>
      </section>
    </main>
  )
}
