import { useTranslation } from 'react-i18next'
import { useParams } from 'react-router'
import { Secao } from '@/componentes/layout/Secao'
import { CabecalhoPost } from '@/componentes/post/CabecalhoPost'
import { ConteudoPost } from '@/componentes/post/ConteudoPost'
import { LinkTexto } from '@/componentes/ui/LinkTexto'
import { postsExemplo, type PostCompleto } from '@/dados/exemplos'
import { useTituloPagina } from '@/hooks/useTituloPagina'
import { OutroPost } from '@/secoes/blog/OutroPost'
import { NaoEncontrada } from './NaoEncontrada'

/** Post aberto. Posts são só em português, mesmo com a interface em inglês. */
export function Post() {
  const { slug } = useParams()
  const post = postsExemplo.find((p) => p.slug === slug)
  if (!post) return <NaoEncontrada />
  return <PostAberto key={post.slug} post={post} />
}

function PostAberto({ post }: { post: PostCompleto }) {
  const { t } = useTranslation()
  useTituloPagina(post.titulo)

  return (
    <Secao className="border-t-0">
      <div className="mx-auto flex w-full max-w-(--layout-texto) flex-col gap-8">
        <LinkTexto para="/blog" className="self-start">
          <span aria-hidden>←</span> {t('blog.voltar')}
        </LinkTexto>
        <article className="flex flex-col gap-8">
          <CabecalhoPost post={post} />
          <ConteudoPost blocos={post.conteudo} />
        </article>
        <OutroPost atual={post} posts={postsExemplo} />
      </div>
    </Secao>
  )
}
