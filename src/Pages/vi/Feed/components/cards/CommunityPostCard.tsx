
import { useState } from 'react'
import {
  Heart,
  MessageCircle,
  Share2,
  MoreHorizontal,
  MapPin,
} from 'lucide-react'

interface CommunityPost {
  id: string
  author: {
    name: string
    avatar: string
    neighborhood?: string
  }
  content: string
  image?: string
  publishedAt: string
  likes: number
  comments: number
}

interface CommunityPostCardProps {
  post: CommunityPost
}

export default function CommunityPostCard({ post }: CommunityPostCardProps) {
  const [liked, setLiked] = useState(false)
  const [showComments, setShowComments] = useState(false)

  const handleShare = async () => {
    const url = window.location.href

    if (navigator.share) {
      await navigator.share({
        title: `Publicação de ${post.author.name}`,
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
          src={post.author.avatar}
          alt={post.author.name}
          className="h-10 w-10 rounded-full object-cover"
        />

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-gray-900">
            {post.author.name}
          </h3>

          <div className="flex items-center gap-1 text-xs text-gray-500">
            {post.author.neighborhood && (
              <>
                <MapPin size={12} />
                <span>{post.author.neighborhood}</span>
                <span>·</span>
              </>
            )}
            <span>{post.publishedAt}</span>
          </div>
        </div>

        <button
          type="button"
          aria-label="Mais opções"
          className="rounded-full p-2 text-gray-500 hover:bg-gray-100"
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
          alt="Imagem da publicação"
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
