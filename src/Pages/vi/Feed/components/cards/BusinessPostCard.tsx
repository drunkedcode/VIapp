
import { useState } from 'react'
import {
  Heart,
  MessageCircle,
  Share2,
  MoreHorizontal,
  BadgeCheck,
} from 'lucide-react'

interface BusinessPost {
  id: string
  business: {
    name: string
    logo: string
    category: string
    neighborhood?: string
    verified?: boolean
  }
  content: string
  image?: string
  publishedAt: string
  likes: number
  comments: number
  followers?: number
}

interface BusinessPostCardProps {
  post: BusinessPost
}

export default function BusinessPostCard({ post }: BusinessPostCardProps) {
  const [following, setFollowing] = useState(false)
  const [liked, setLiked] = useState(false)
  const [showComments, setShowComments] = useState(false)

  const handleShare = async () => {
    const url = window.location.href

    if (navigator.share) {
      await navigator.share({
        title: post.business.name,
        text: post.content,
        url,
      })
      return
    }

    await navigator.clipboard.writeText(url)
  }

  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="flex items-center gap-3 px-3 pt-3">
        <img
          src={post.business.logo}
          alt={post.business.name}
          className="h-11 w-11 rounded-xl border border-gray-100 object-cover"
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1">
            <h3 className="truncate text-sm font-semibold text-gray-900">
              {post.business.name}
            </h3>

            {post.business.verified && (
              <BadgeCheck
                size={15}
                className="shrink-0 text-blue-500"
                fill="currentColor"
                stroke="white"
              />
            )}
          </div>

          <p className="text-xs text-gray-500">
            {post.business.category}
            {post.business.neighborhood && ` · ${post.business.neighborhood}`}
            {' · '}
            {post.publishedAt}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setFollowing((value) => !value)}
          aria-pressed={following}
          className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
            following
              ? 'bg-gray-100 text-gray-700'
              : 'bg-yellow-400 text-gray-950 hover:bg-yellow-300'
          }`}
        >
          {following ? 'Seguindo' : 'Seguir'}
        </button>

        <button
          type="button"
          aria-label="Mais opções"
          className="rounded-full p-1.5 text-gray-500 hover:bg-gray-100"
        >
          <MoreHorizontal size={20} />
        </button>
      </div>

      <p className="px-3 pb-3 pt-3 text-sm leading-relaxed text-gray-800">
        {post.content}
      </p>

      {post.image && (
        <img
          src={post.image}
          alt={`Publicação de ${post.business.name}`}
          className="max-h-[420px] w-full object-cover"
          loading="lazy"
        />
      )}

      <div className="flex items-center justify-between px-3 py-3">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setLiked((value) => !value)}
            aria-label={liked ? 'Descurtir publicação' : 'Curtir publicação'}
            aria-pressed={liked}
            className={`flex items-center gap-1.5 text-sm ${
              liked ? 'text-red-500' : 'text-gray-600'
            }`}
          >
            <Heart size={19} fill={liked ? 'currentColor' : 'none'} />
            {post.likes + (liked ? 1 : 0)}
          </button>

          <button
            type="button"
            onClick={() => setShowComments((value) => !value)}
            aria-expanded={showComments}
            className="flex items-center gap-1.5 text-sm text-gray-600"
          >
            <MessageCircle size={19} />
            {post.comments}
          </button>
        </div>

        <button
          type="button"
          onClick={handleShare}
          className="flex items-center gap-1.5 text-sm text-gray-600"
        >
          <Share2 size={18} />
          Compartilhar
        </button>
      </div>

      {showComments && (
        <div className="border-t border-gray-100 px-3 py-3">
          <p className="text-sm text-gray-500">
            Os comentários desta publicação aparecerão aqui.
          </p>
        </div>
      )}
    </article>
  )
}
