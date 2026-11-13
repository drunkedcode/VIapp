
import { useEffect, useRef, useState } from 'react'
import {
  Heart,
  MessageCircle,
  Share2,
  Volume2,
  VolumeX,
  Play,
  MoreHorizontal,
  BadgeCheck,
} from 'lucide-react'

interface Reel {
  id: string
  video: string
  poster: string
  business: {
    name: string
    logo: string
    verified?: boolean
  }
  description: string
  publishedAt: string
  likes: number
  comments: number
  views: string
  hashtags?: string[]
}

interface ReelPlayerProps {
  reel: Reel
}

export default function ReelPlayer({ reel }: ReelPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [liked, setLiked] = useState(false)
  const [following, setFollowing] = useState(false)
  const [showComments, setShowComments] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  // Reproduce únicamente cuando este Reel está visible.
  useEffect(() => {
    const element = containerRef.current
    const video = videoRef.current

    if (!element || !video) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.65) {
          video.play().catch(() => {
            setIsPlaying(false)
          })
        } else {
          video.pause()
        }
      },
      { threshold: [0, 0.65, 1] },
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
      video.pause()
    }
  }, [])

  const togglePlayback = () => {
    const video = videoRef.current
    if (!video) return

    if (video.paused) {
      video.play().catch(() => setIsPlaying(false))
    } else {
      video.pause()
    }
  }

  const toggleMute = () => {
    const video = videoRef.current
    if (!video) return

    video.muted = !video.muted
    setIsMuted(video.muted)
  }

  const handleShare = async () => {
    const shareData = {
      title: reel.business.name,
      text: reel.description,
      url: window.location.href,
    }

    try {
      if (navigator.share) {
        await navigator.share(shareData)
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareData.url)
      }
    } catch {
      // O usuário pode cancelar o compartilhamento.
    }
  }

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <article
      ref={containerRef}
      className="relative h-full w-full shrink-0 snap-start snap-always overflow-hidden bg-black text-white"
    >
      <video
        ref={videoRef}
        src={reel.video}
        poster={reel.poster}
        muted={isMuted}
        loop
        playsInline
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(event) =>
          setCurrentTime(event.currentTarget.currentTime)
        }
        onLoadedMetadata={(event) =>
          setDuration(event.currentTarget.duration)
        }
        onEnded={() => setIsPlaying(false)}
        onClick={togglePlayback}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Gradientes para leitura dos textos */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/75" />

      {/* Botão de reprodução */}
      {!isPlaying && (
        <button
          type="button"
          onClick={togglePlayback}
          aria-label="Reproduzir vídeo"
          className="absolute left-1/2 top-1/2 z-10 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 backdrop-blur-sm"
        >
          <Play size={30} fill="white" />
        </button>
      )}

      {/* Controle superior */}
      <div className="absolute right-3 top-3 z-10">
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Ativar som' : 'Silenciar vídeo'}
          className="rounded-full bg-black/40 p-2.5 backdrop-blur-sm"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      </div>

      {/* Ações laterais */}
      <div className="absolute bottom-24 right-3 z-10 flex flex-col items-center gap-5">
        <button
          type="button"
          onClick={() => setLiked((value) => !value)}
          aria-label={liked ? 'Descurtir Reel' : 'Curtir Reel'}
          aria-pressed={liked}
          className="flex flex-col items-center gap-1"
        >
          <Heart
            size={29}
            fill={liked ? '#ef4444' : 'none'}
            className={liked ? 'text-red-500' : 'text-white'}
          />
          <span className="text-xs font-semibold">
            {liked
              ? (reel.likes + 1).toLocaleString('pt-BR')
              : reel.likes.toLocaleString('pt-BR')}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setShowComments((value) => !value)}
          aria-expanded={showComments}
          className="flex flex-col items-center gap-1"
        >
          <MessageCircle size={28} />
          <span className="text-xs font-semibold">
            {reel.comments}
          </span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="flex flex-col items-center gap-1"
        >
          <Share2 size={27} />
          <span className="text-xs font-semibold">Compartilhar</span>
        </button>

        <div className="flex flex-col items-center gap-1">
          <Play size={20} />
          <span className="text-xs font-semibold">{reel.views}</span>
        </div>

        <button
          type="button"
          aria-label="Mais opções"
          className="rounded-full p-1"
        >
          <MoreHorizontal size={25} />
        </button>
      </div>

      {/* Informações do negócio */}
      <div className="absolute bottom-5 left-3 z-10 max-w-[calc(100%-100px)]">
        <div className="mb-3 flex items-center gap-2.5">
          <img
            src={reel.business.logo}
            alt={reel.business.name}
            className="h-9 w-9 rounded-full border border-white/40 object-cover"
          />

          <div className="flex min-w-0 items-center gap-1">
            <span className="truncate text-sm font-bold">
              {reel.business.name}
            </span>

            {reel.business.verified && (
              <BadgeCheck
                size={15}
                className="shrink-0 text-blue-400"
                fill="currentColor"
                stroke="white"
              />
            )}
          </div>

          <button
            type="button"
            onClick={() => setFollowing((value) => !value)}
            aria-pressed={following}
            className={`shrink-0 rounded-full border px-3 py-1 text-xs font-semibold ${
              following
                ? 'border-white/50 bg-white/15 text-white'
                : 'border-white bg-transparent text-white'
            }`}
          >
            {following ? 'Seguindo' : 'Seguir'}
          </button>
        </div>

        <p className="line-clamp-2 text-sm leading-relaxed">
          {reel.description}
        </p>

        {reel.hashtags && reel.hashtags.length > 0 && (
          <p className="mt-1 text-xs font-semibold text-white/90">
            {reel.hashtags.map((tag) => `#${tag}`).join(' ')}
          </p>
        )}

        <p className="mt-1 text-[11px] text-white/70">
          {reel.publishedAt}
        </p>
      </div>

      {/* Progresso do vídeo */}
      <div className="absolute bottom-0 left-0 z-20 h-1 w-full bg-white/25">
        <div
          className="h-full bg-yellow-400 transition-[width] duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Painel de comentários provisório */}
      {showComments && (
        <div className="absolute inset-x-0 bottom-0 z-30 rounded-t-2xl bg-white p-4 pb-8 text-gray-900 shadow-2xl">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-bold">Comentários</h3>
            <button
              type="button"
              onClick={() => setShowComments(false)}
              className="text-sm text-gray-500"
            >
              Fechar
            </button>
          </div>

          <p className="py-5 text-center text-sm text-gray-500">
            Os comentários deste Reel aparecerão aqui.
          </p>
        </div>
      )}
    </article>
  )
}
