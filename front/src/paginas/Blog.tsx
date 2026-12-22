import { useTranslation } from 'react-i18next'
import { CabecalhoSecao } from '@/componentes/layout/CabecalhoSecao'
import { Secao } from '@/componentes/layout/Secao'
import { LinkTexto } from '@/componentes/ui/LinkTexto'
import { postsExemplo } from '@/dados/exemplos'

/** Lista do blog (esqueleto com os posts de exemplo; filtros e cards na frente "telas das páginas"). */
export function Blog() {
  const { t } = useTranslation()
  return (
    <Secao rotuloId="titulo-blog" className="border-t-0">
      <CabecalhoSecao
        id="titulo-blog"
        nivel={1}
        referencia={t('blog.cabecalho.referencia')}
        titulo={t('blog.cabecalho.titulo')}
        destaque={t('blog.cabecalho.destaque')}
      />
      <ul lang="pt-BR" className="flex flex-col gap-4">
        {postsExemplo.map((post) => (
          <li key={post.slug}>
            <LinkTexto para={`/blog/${post.slug}`}>{post.titulo}</LinkTexto>
          </li>
        ))}
      </ul>
    </Secao>
  )
}
