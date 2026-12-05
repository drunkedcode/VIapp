
import { useState } from 'react'
import {
  MessageCircle,
  Send,
  Check,
  Clock,
  ChevronDown,
} from 'lucide-react'

type CommentStatus = 'pending' | 'answered'

interface BusinessComment {
  id: string
  author: string
  avatar: string
  message: string
  publication: string
  publicationType: 'Reel' | 'Ads'
  date: string
  status: CommentStatus
  reply?: string
}

type FilterKey = 'All' | 'Pending' | 'Answered'

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'All', label: 'Todos' },
  { key: 'Pending', label: 'Pendentes' },
  { key: 'Answered', label: 'Respondidos' },
]

const MOCK_COMMENTS: BusinessComment[] = [
  {
    id: '1',
    author: 'Maria Oliveira',
    avatar: 'https://i.pravatar.cc/150?img=47',
    message: 'Essa promoção ainda está disponível? Gostaria de aproveitar!',
    publication: 'Oferta da Semana',
    publicationType: 'Ads',
    date: 'Há 15 minutos',
    status: 'pending',
  },
  {
    id: '2',
    author: 'Carlos Santos',
    avatar: 'https://i.pravatar.cc/150?img=12',
    message: 'A carne está com uma aparência excelente! Qual o preço do quilo?',
    publication: 'Churrasco em Casa',
    publicationType: 'Reel',
    date: 'Há 1 hora',
    status: 'pending',
  },
  {
    id: '3',
    author: 'Ana Costa',
    avatar: 'https://i.pravatar.cc/150?img=44',
    message: 'Sempre compro com vocês. Atendimento excelente!',
    publication: 'Promoção de Carnes',
    publicationType: 'Ads',
    date: 'Há 3 horas',
    status: 'answered',
    reply: 'Muito obrigado pela preferência, Ana! Será sempre bem-vinda.',
  },
  {
    id: '4',
    author: 'Pedro Almeida',
    avatar: 'https://i.pravatar.cc/150?img=13',
    message: 'Vocês fazem entrega no Capão Raso?',
    publication: 'Churrasco em Casa',
    publicationType: 'Reel',
    date: 'Ontem',
    status: 'pending',
  },
]

export default function CommentsTabs() {
  const [comments, setComments] = useState(MOCK_COMMENTS)
  const [filter, setFilter] = useState<FilterKey>('All')
  const [replyingTo, setReplyingTo] = useState<string | null>(null)
  const [replyText, setReplyText] = useState('')

  const pendingCount = comments.filter(
    (comment) => comment.status === 'pending',
  ).length

  const filteredComments = comments.filter((comment) => {
    if (filter === 'Pending') return comment.status === 'pending'
    if (filter === 'Answered') return comment.status === 'answered'
    return true
  })

  const handleReply = (commentId: string) => {
    const message = replyText.trim()

    if (!message) return

    setComments((current) =>
      current.map((comment) =>
        comment.id === commentId
          ? {
              ...comment,
              status: 'answered',
              reply: message,
            }
          : comment,
      ),
    )

    setReplyText('')
    setReplyingTo(null)
  }

  return (
    <section className="container section flex flex-col gap-4">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Comentários
            </h2>
            <p className="text-xs text-gray-500">
              Interaja com seus clientes.
            </p>
          </div>

          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-yellow-100">
            <MessageCircle size={22} className="text-yellow-700" />
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between rounded-xl border border-yellow-100 bg-yellow-50 p-3">
          <div>
            <p className="text-xs text-gray-600">
              Comentários aguardando resposta
            </p>
            <strong className="text-2xl font-bold text-gray-900">
              {pendingCount}
            </strong>
          </div>

          <Clock size={25} className="text-yellow-600" />
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-3 gap-2 rounded-xl bg-gray-100 p-1">
        {FILTERS.map((item) => {
          const active = filter === item.key

          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setFilter(item.key)}
              aria-pressed={active}
              className={`rounded-lg px-2 py-2.5 text-xs font-bold transition-colors ${
                active
                  ? 'bg-yellow-400 text-gray-950 shadow-sm'
                  : 'text-gray-600 hover:bg-white'
              }`}
            >
              {item.label}
            </button>
          )
        })}
      </div>

      {/* Comment list */}
      {filteredComments.length > 0 ? (
        <div className="flex flex-col gap-3">
          {filteredComments.map((comment) => {
            const isReplying = replyingTo === comment.id

            return (
              <article
                key={comment.id}
                className="rounded-2xl border border-gray-100 bg-white p-3 shadow-sm"
              >
                {/* Author */}
                <div className="flex items-start gap-3">
                  <img
                    src={comment.avatar}
                    alt={comment.author}
                    className="h-10 w-10 shrink-0 rounded-full object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <strong className="text-sm text-gray-900">
                        {comment.author}
                      </strong>

                      {comment.status === 'pending' ? (
                        <span className="rounded-full bg-yellow-100 px-2 py-1 text-[10px] font-bold text-yellow-700">
                          Pendente
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 rounded-full bg-green-100 px-2 py-1 text-[10px] font-bold text-green-700">
                          <Check size={11} />
                          Respondido
                        </span>
                      )}
                    </div>

                    <p className="mt-1 text-xs leading-relaxed text-gray-700">
                      {comment.message}
                    </p>

                    <span className="mt-2 block text-[10px] text-gray-400">
                      {comment.date}
                    </span>
                  </div>
                </div>

                {/* Publication reference */}
                <div className="mt-3 flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2">
                  <div className="min-w-0">
                    <span className="text-[10px] text-gray-400">
                      Publicação
                    </span>
                    <p className="truncate text-xs font-semibold text-gray-700">
                      {comment.publication}
                    </p>
                  </div>

                  <span className="ml-2 shrink-0 rounded-md bg-white px-2 py-1 text-[10px] font-semibold text-gray-500">
                    {comment.publicationType}
                  </span>
                </div>

                {/* Existing reply */}
                {comment.reply && (
                  <div className="mt-3 rounded-xl border-l-2 border-yellow-400 bg-yellow-50 p-3">
                    <p className="text-[10px] font-bold text-gray-600">
                      Sua resposta
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-gray-700">
                      {comment.reply}
                    </p>
                  </div>
                )}

                {/* Reply form */}
                {isReplying && (
                  <div className="mt-3 flex flex-col gap-2">
                    <textarea
                      value={replyText}
                      onChange={(event) => setReplyText(event.target.value)}
                      placeholder="Escreva sua resposta..."
                      rows={3}
                      className="w-full resize-none rounded-xl border border-gray-200 bg-white p-3 text-sm text-gray-800 outline-none focus:border-yellow-400"
                    />

                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setReplyingTo(null)
                          setReplyText('')
                        }}
                        className="rounded-lg px-3 py-2 text-xs font-semibold text-gray-500"
                      >
                        Cancelar
                      </button>

                      <button
                        type="button"
                        onClick={() => handleReply(comment.id)}
                        disabled={!replyText.trim()}
                        className="flex items-center gap-2 rounded-lg bg-yellow-400 px-4 py-2 text-xs font-bold text-gray-950 disabled:opacity-50"
                      >
                        <Send size={13} />
                        Enviar resposta
                      </button>
                    </div>
                  </div>
                )}

                {/* Actions */}
                {!isReplying && comment.status === 'pending' && (
                  <button
                    type="button"
                    onClick={() => {
                      setReplyingTo(comment.id)
                      setReplyText('')
                    }}
                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-yellow-400 py-2.5 text-xs font-bold text-gray-800 transition hover:bg-yellow-50"
                  >
                    <MessageCircle size={15} />
                    Responder comentário
                  </button>
                )}
              </article>
            )
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 py-12 text-center">
          <MessageCircle size={30} className="mb-3 text-gray-300" />

          <h3 className="text-sm font-semibold text-gray-800">
            Nenhum comentário encontrado
          </h3>

          <p className="mt-1 max-w-xs text-xs text-gray-500">
            Quando houver comentários nesta categoria, eles aparecerão aqui.
          </p>
        </div>
      )}
    </section>
  )
}
