import { ArrowDown } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CardPost } from '@/componentes/post/CardPost'
import { Botao } from '@/componentes/ui/Botao'
import type { PostResumo } from '@/dados/exemplos'
import { Surgir } from '@/movimento'

const POR_VEZ = 5

/** Cards do blog, de 5 em 5. */
export function ListaPosts({ posts }: { posts: PostResumo[] }) {
  const { t } = useTranslation()
  const [visiveis, setVisiveis] = useState(POR_VEZ)
  const lista = useRef<HTMLUListElement>(null)

  // Ao carregar mais, o foco vai para o primeiro post novo: o botão pode sumir da tela.
  useEffect(() => {
    if (visiveis === POR_VEZ) return
    lista.current?.children[visiveis - POR_VEZ]?.querySelector('a')?.focus()
  }, [visiveis])

  if (posts.length === 0) {
    return <p className="t-corpo-m text-texto-suave">{t('blogPagina.vazio')}</p>
  }

  return (
    <>
      <ul ref={lista}>
        {posts.slice(0, visiveis).map((post, i) => (
          <li key={post.slug}>
            {/* Os primeiros aparecem na hora; só os de "carregar mais" surgem. */}
            {i < POR_VEZ ? (
              <CardPost post={post} />
            ) : (
              <Surgir ordem={i % POR_VEZ}>
                <CardPost post={post} />
              </Surgir>
            )}
          </li>
        ))}
      </ul>
      {visiveis < posts.length && (
        <Botao estilo="secundario" className="self-start" onClick={() => setVisiveis((n) => n + POR_VEZ)}>
          {t('blogPagina.carregarMais')}
          <ArrowDown aria-hidden />
        </Botao>
      )}
    </>
  )
}
