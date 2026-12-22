import { useTranslation } from 'react-i18next'
import { LinkTexto } from '@/componentes/ui/LinkTexto'
import type { PostResumo } from '@/dados/exemplos'
import { EtiquetaCategoria } from './EtiquetaCategoria'
import { useFormatarData } from './formatar-data'

/** Card de post (DESIGN.md, seção 7). Título e resumo são sempre em português. */
export function CardPost({ post }: { post: PostResumo }) {
  const { t } = useTranslation()
  const formatarData = useFormatarData()
  return (
    <article className="flex flex-col items-start gap-3 border border-borda bg-superficie p-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <time dateTime={post.publicadoEm} className="t-mono-micro text-texto-suave">
          {formatarData(post.publicadoEm)}
        </time>
        <EtiquetaCategoria categoria={post.categoria} />
        <span className="t-mono-micro text-texto-suave">
          {t('blogPagina.minutosLeitura', { minutos: post.minutosLeitura })}
        </span>
      </div>
      <h2 lang="pt-BR" className="t-titulo-m max-w-[640px] text-texto">
        {post.titulo}
      </h2>
      <p lang="pt-BR" className="t-corpo-s max-w-[640px] text-texto-suave">
        {post.resumo}
      </p>
      <LinkTexto
        para={`/blog/${post.slug}`}
        rotulo={t('blogPagina.lerPostRotulo', { titulo: post.titulo })}
      >
        {t('blogPagina.lerPost')}
      </LinkTexto>
    </article>
  )
}
