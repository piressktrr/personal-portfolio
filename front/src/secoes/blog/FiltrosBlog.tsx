import { useTranslation } from 'react-i18next'
import { Filtro } from '@/componentes/post/Filtro'
import { CATEGORIAS, type Categoria, type PostResumo } from '@/dados/exemplos'

interface FiltrosBlogProps {
  posts: PostResumo[]
  /** null = todas. */
  categoria: Categoria | null
  aoEscolher: (categoria: Categoria | null) => void
}

export function FiltrosBlog({ posts, categoria, aoEscolher }: FiltrosBlogProps) {
  const { t } = useTranslation()
  return (
    // O espaço entre linhas evita que as áreas de toque (44px no celular) se sobreponham.
    <div
      role="group"
      aria-labelledby="rotulo-filtros"
      className="flex flex-wrap items-center gap-x-2 gap-y-[18px]"
    >
      <span id="rotulo-filtros" className="t-mono-rotulo text-texto-suave">
        {t('blogPagina.categoria')}
      </span>
      <Filtro
        rotulo={t('blogPagina.todas')}
        contagem={posts.length}
        ativo={categoria === null}
        aoEscolher={() => aoEscolher(null)}
      />
      {CATEGORIAS.map((c) => (
        <Filtro
          key={c}
          rotulo={t(`blogPagina.categorias.${c}`)}
          contagem={posts.filter((p) => p.categoria === c).length}
          ativo={categoria === c}
          aoEscolher={() => aoEscolher(c)}
        />
      ))}
    </div>
  )
}
