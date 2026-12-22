import { useTranslation } from 'react-i18next'
import { useParams } from 'react-router'
import { Secao } from '@/componentes/layout/Secao'
import { LinkTexto } from '@/componentes/ui/LinkTexto'
import { postsExemplo } from '@/dados/exemplos'
import { NaoEncontrada } from './NaoEncontrada'

/** Post aberto. Posts são só em português: o artigo fica com lang="pt-BR" mesmo com a interface em EN. */
export function Post() {
  const { t } = useTranslation()
  const { slug } = useParams()
  const post = postsExemplo.find((p) => p.slug === slug)
  if (!post) return <NaoEncontrada />

  return (
    <Secao className="border-t-0">
      <LinkTexto para="/blog">{t('blog.voltar')}</LinkTexto>
      <article lang="pt-BR" className="flex max-w-(--layout-texto) flex-col gap-6">
        <h1 className="t-display-m text-texto">{post.titulo}</h1>
        <p className="t-corpo-l text-texto-suave">{post.resumo}</p>
      </article>
    </Secao>
  )
}
