import { useTranslation } from 'react-i18next'
import { CardPost } from '@/componentes/post/CardPost'
import type { PostResumo } from '@/dados/exemplos'

interface OutroPostProps {
  atual: PostResumo
  /** Do mais novo para o mais antigo. */
  posts: PostResumo[]
}

/** Fim do post: o publicado em seguida ou, no mais recente, o anterior. */
export function OutroPost({ atual, posts }: OutroPostProps) {
  const { t } = useTranslation()
  const indice = posts.findIndex((p) => p.slug === atual.slug)
  const proximo = posts[indice - 1]
  const outro = proximo ?? posts[indice + 1]
  if (!outro) return null

  return (
    <aside aria-labelledby="rotulo-outro-post" className="flex flex-col gap-8 border-t border-borda pt-8">
      <p id="rotulo-outro-post" className="t-mono-rotulo text-texto-suave">
        {proximo ? t('blogPagina.proximoPost') : t('blogPagina.postAnterior')}
      </p>
      <CardPost post={outro} />
    </aside>
  )
}
