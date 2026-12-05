import { useRef, type ChangeEvent } from 'react'
import { Camera, ImagePlus, X } from 'lucide-react'
import { processFiles, type MediaError } from '../media.types'

interface ImageUploadProps {
  /** Controlado por el padre: URL de la imagen elegida (blob o remota) */
  previewUrl?: string | null
  onChange: (file: File, previewUrl: string) => void
  onRemove?: () => void
  onError?: (errors: MediaError[]) => void
  title?: string
  hint?: string
  aspect?: 'square' | 'video' | 'wide'
  shape?: 'rounded' | 'circle'
  maxSizeMB?: number
  className?: string
}

const ASPECT_CLASS = {
  square: 'aspect-square',
  video: 'aspect-video',
  wide: 'aspect-[3/1]',
} as const

const SHAPE_CLASS = {
  rounded: 'rounded-2xl',
  circle: 'rounded-full',
} as const

const ACCEPT = ['png', 'jpg', 'jpeg', 'webp']

export function ImageUpload({
  previewUrl = null,
  onChange,
  onRemove,
  onError,
  title = 'Adicionar foto',
  hint = 'Toque para escolher uma imagem (PNG, JPG, WEBP)',
  aspect = 'video',
  shape = 'rounded',
  maxSizeMB = 5,
  className = '',
}: ImageUploadProps) {
  const lastBlob = useRef<string | null>(null)

  const releaseLastBlob = () => {
    if (lastBlob.current) URL.revokeObjectURL(lastBlob.current)
    lastBlob.current = null
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return

    const { items, errors } = processFiles([file], { maxSizeMB, accept: ACCEPT })
    if (errors.length > 0) return onError?.(errors)

    releaseLastBlob()
    lastBlob.current = items[0].url
    onChange(file, items[0].url)
  }

  const handleRemove = () => {
    releaseLastBlob()
    onRemove?.()
  }

  const frame = `${ASPECT_CLASS[aspect]} ${SHAPE_CLASS[shape]}`

  return (
    <div className={`relative ${className}`}>
      <label
        className={`group relative flex w-full cursor-pointer items-center justify-center overflow-hidden border-2 border-dashed border-[var(--media-border)] bg-[var(--media-bg-muted)] transition focus-within:border-[var(--media-accent)] hover:border-[var(--media-accent)] ${frame}`}
      >
        {previewUrl ? (
          <>
            <img
              src={previewUrl}
              alt=""
              className="h-full w-full object-cover"
            />
            <span className="absolute bottom-2 right-2 grid h-9 w-9 place-items-center rounded-full bg-[var(--media-accent)] text-[var(--media-accent-text)] shadow-md">
              <Camera className="h-4 w-4" />
            </span>
          </>
        ) : (
          <span className="flex flex-col items-center px-4 text-center">
            <ImagePlus className="mb-1 h-8 w-8 text-[var(--media-accent)] transition-transform group-hover:scale-110" />
            <span className="text-sm font-semibold text-[var(--media-text)]">
              {title}
            </span>
            <span className="mt-1 text-[11px] text-[var(--media-text-muted)]">
              {hint}
            </span>
          </span>
        )}

        <input
          type="file"
          accept={ACCEPT.map((ext) => `.${ext}`).join(',')}
          onChange={handleChange}
          className="sr-only"
          aria-label={title}
        />
      </label>

      {previewUrl && onRemove && (
        <button
          type="button"
          onClick={handleRemove}
          aria-label="Remover foto"
          className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-black/60 text-white transition hover:bg-[var(--media-danger)]"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}

export default ImageUpload
