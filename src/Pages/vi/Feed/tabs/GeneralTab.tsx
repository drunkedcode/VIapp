
import type { ComponentProps } from 'react'

import CommunityPostCard from '../components/cards/CommunityPostCard'
import BusinessPostCard from '../components/cards/BusinessPostCard'
import PromotionCard from '../components/cards/PromotionCard'
import NoticeCard from '../components/cards/NoticeCard'

type CommunityPost = ComponentProps<typeof CommunityPostCard>['post']
type BusinessPost = ComponentProps<typeof BusinessPostCard>['post']
type Promotion = ComponentProps<typeof PromotionCard>['promotion']
type Notice = ComponentProps<typeof NoticeCard>['notice']

type FeedItem =
  | {
      id: string
      type: 'community'
      post: CommunityPost
    }
  | {
      id: string
      type: 'business'
      post: BusinessPost
    }
  | {
      id: string
      type: 'promotion'
      post: Promotion
    }
  | {
      id: string
      type: 'notice'
      post: Notice
    }

const MOCK_FEED: FeedItem[] = [
  {
    id: 'community-1',
    type: 'community',
    post: {
      id: 'community-1',
      author: {
        name: 'Maria Oliveira',
        avatar: 'https://i.pravatar.cc/150?img=47',
        neighborhood: 'Zumbi dos Palmares',
      },
      content:
        'Hoje tem feira no bairro! Venham prestigiar os nossos comerciantes e aproveitar essa manhã especial com a família.',
      image:
        'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=900',
      publishedAt: 'há 2 horas',
      likes: 34,
      comments: 12,
    },
  },
  {
    id: 'business-1',
    type: 'business',
    post: {
      id: 'business-1',
      business: {
        name: 'Comércio do Zé',
        logo: 'https://i.pravatar.cc/150?img=12',
        category: 'Mercearia',
        neighborhood: 'Zumbi dos Palmares',
        verified: true,
      },
      content:
        'Promoção especial essa semana! Venha conhecer nossas novidades e aproveitar as ofertas que preparamos para você.',
      image:
        'https://images.unsplash.com/photo-1604719312566-8912e9c8a213?w=900',
      publishedAt: 'há 3 horas',
      likes: 28,
      comments: 5,
    },
  },
  {
    id: 'promotion-1',
    type: 'promotion',
    post: {
      id: 'promotion-1',
      business: {
        name: 'Mercado do Bairro',
        logo: 'https://i.pravatar.cc/150?img=13',
        neighborhood: 'Centro',
        verified: true,
      },
      title: 'Desconto especial para você!',
      description:
        'Aproveite 20% de desconto em produtos selecionados. Passe em nossa loja e confira as ofertas.',
      image:
        'https://images.unsplash.com/photo-1542838132-92c53300491e?w=900',
      discount: '20%',
      validUntil: '30/11/2026',
      likes: 56,
      actionLabel: 'Ver oferta',
    },
  },
  {
    id: 'notice-1',
    type: 'notice',
    post: {
      id: 'notice-1',
      kind: 'event',
      source: {
        name: 'Comunidade Zumbi',
        verified: true,
      },
      title: 'Feira comunitária neste sábado',
      description:
        'Teremos música, gastronomia, artesanato e atividades para toda a família. Participe e prestigie os talentos do nosso bairro!',
      image:
        'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=900',
      publishedAt: 'há 5 horas',
      date: '14/11/2026',
      time: '09:00',
      location: 'Praça Central',
      likes: 42,
      actionLabel: 'Saiba mais',
    },
  },
]

export default function GeneralTab() {
  const feed = MOCK_FEED

  if (!feed.length) {
    return (
      <section className="container section">
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <span className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-gray-100">
            <span className="text-2xl">📍</span>
          </span>

          <h2 className="text-base font-semibold text-gray-800">
            Ainda não há novidades por aqui
          </h2>

          <p className="mt-1 max-w-xs text-sm text-gray-500">
            Quando houver novidades no seu bairro, elas aparecerão aqui.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section
      className="container section"
      aria-label="Mural do bairro"
    >
      <div className="flex flex-col gap-4">
        {feed.map((item) => {
          switch (item.type) {
            case 'community':
              return (
                <CommunityPostCard
                  key={item.id}
                  post={item.post}
                />
              )

            case 'business':
              return (
                <BusinessPostCard
                  key={item.id}
                  post={item.post}
                />
              )

            case 'promotion':
              return (
                <PromotionCard
                  key={item.id}
                  promotion={item.post}
                />
              )

            case 'notice':
              return (
                <NoticeCard
                  key={item.id}
                  notice={item.post}
                />
              )

            default:
              return null
          }
        })}
      </div>
    </section>
  )
}
