
import ReelPlayer from '../components/reels/ReelPlayer'

interface ReelItem {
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

const MOCK_REELS: ReelItem[] = [
  {
    id: 'reel-1',
    video:
      'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    poster:
      'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900',
    business: {
      name: 'VI Mural',
      logo: '/vi-logo-master-1024.png',
      verified: true,
    },
    description:
      'Mauzinho é vida! 💛 Conheça as novidades do nosso bairro.',
    publishedAt: 'há 2 horas',
    likes: 4200,
    comments: 246,
    views: '8,2 mil',
    hashtags: ['Bairro', 'Manaus', 'VI'],
  },
  {
    id: 'reel-2',
    video: 'https://www.w3schools.com/html/mov_bbb.mp4',
    poster:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900',
    business: {
      name: 'Comércio do Zé',
      logo: 'https://i.pravatar.cc/150?img=12',
      verified: true,
    },
    description:
      'Venha conhecer nossa loja! Temos novidades esperando por você. 🛍️',
    publishedAt: 'há 4 horas',
    likes: 856,
    comments: 38,
    views: '3,5 mil',
    hashtags: ['ComércioLocal', 'Ofertas'],
  },
  {
    id: 'reel-3',
    video:
      'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    poster:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900',
    business: {
      name: 'Cantinho da Praça',
      logo: 'https://i.pravatar.cc/150?img=32',
    },
    description:
      'Um lugar especial para reunir a família e aproveitar bons momentos! ❤️',
    publishedAt: 'há 6 horas',
    likes: 1240,
    comments: 82,
    views: '5,1 mil',
    hashtags: ['Gastronomia', 'NossoBairro'],
  },
]

export default function ReelsTab() {
  const reels = MOCK_REELS

  if (!reels.length) {
    return (
      <section className="flex h-full min-h-[300px] items-center justify-center bg-black px-6 text-center text-white">
        <div>
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
            <span className="text-3xl">▶</span>
          </div>

          <h2 className="text-lg font-bold">
            Ainda não há Reels por aqui
          </h2>

          <p className="mt-2 text-sm text-white/60">
            Em breve você poderá descobrir vídeos dos negócios do seu bairro.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section
      aria-label="Reels do bairro"
      className="w-full overflow-hidden bg-black"
      style={{
        height: 'calc(100dvh - 11rem - env(safe-area-inset-bottom))',
      }}
    >
      <div className="h-full w-full snap-y snap-mandatory overflow-y-auto overscroll-y-contain scrollbar-none">
        {reels.map((reel) => (
          <div key={reel.id} className="h-full w-full">
            <ReelPlayer reel={reel} />
          </div>
        ))}
      </div>
    </section>
  )
}
