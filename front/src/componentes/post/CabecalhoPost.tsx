import { Calendar, Clock } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Tag } from '@/componentes/ui/Tag'
import type { PostResumo } from '@/dados/exemplos'
import { useFormatarData } from './formatar-data'

/** Topo do post aberto: categoria, título, resumo, data, leitura e tags. */
export function CabecalhoPost({ post }: { post: PostResumo }) {
  const { t } = useTranslation()
  const formatarData = useFormatarData()
  return (
    <header className="flex flex-col gap-4 border-b border-borda pb-4">
      <p className="t-mono-rotulo text-destaque">{t(`blogPagina.categorias.${post.categoria}`)}</p>
      <h1 lang="pt-BR" className="t-display-m text-texto">
        {post.titulo}
      </h1>
      <p lang="pt-BR" className="t-corpo-l text-texto-suave">
        {post.resumo}
      </p>
      <div className="t-mono-micro flex flex-wrap gap-x-4 gap-y-2 text-texto-suave">
        <span className="inline-flex items-center gap-1.5">
          <Calendar aria-hidden className="size-3.5 text-texto" />
          <time dateTime={post.publicadoEm}>{formatarData(post.publicadoEm)}</time>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock aria-hidden className="size-3.5 text-texto" />
          {t('blogPagina.minutosLeitura', { minutos: post.minutosLeitura })}
        </span>
      </div>
      <ul lang="pt-BR" className="flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <li key={tag} className="flex">
            <Tag className="bg-superficie">{tag}</Tag>
          </li>
        ))}
      </ul>
    </header>
  )
}
