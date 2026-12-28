import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router'
import { CabecalhoSecao } from '@/componentes/layout/CabecalhoSecao'
import { Secao } from '@/componentes/layout/Secao'
import { CATEGORIAS, postsExemplo, type Categoria } from '@/dados/exemplos'
import { useTituloPagina } from '@/hooks/useTituloPagina'
import { FiltrosBlog } from '@/secoes/blog/FiltrosBlog'
import { ListaPosts } from '@/secoes/blog/ListaPosts'

function lerCategoria(valor: string | null): Categoria | null {
  return CATEGORIAS.find((c) => c === valor) ?? null
}

/** Lista do blog. O filtro fica no endereço (/blog?categoria=backend), então dá para compartilhar. */
export function Blog() {
  const { t } = useTranslation()
  const [parametros, setParametros] = useSearchParams()
  const categoria = lerCategoria(parametros.get('categoria'))
  const posts = categoria ? postsExemplo.filter((p) => p.categoria === categoria) : postsExemplo
  useTituloPagina(t('menu.blog'))

  function escolher(nova: Categoria | null) {
    setParametros(nova ? { categoria: nova } : {}, { replace: true, preventScrollReset: true })
  }

  return (
    <Secao rotuloId="titulo-blog" className="border-t-0">
      <CabecalhoSecao
        id="titulo-blog"
        nivel={1}
        referencia={t('blog.cabecalho.referencia')}
        titulo={t('blog.cabecalho.titulo')}
        destaque={t('blog.cabecalho.destaque')}
      />
      <FiltrosBlog posts={postsExemplo} categoria={categoria} aoEscolher={escolher} />
      <p role="status" className="sr-only">
        {t('blogPagina.resultado', { count: posts.length })}
      </p>
      <ListaPosts key={categoria ?? 'todas'} posts={posts} />
    </Secao>
  )
}
