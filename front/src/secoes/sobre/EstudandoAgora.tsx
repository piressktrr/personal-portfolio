import { useTranslation } from 'react-i18next'
import { Secao } from '@/componentes/layout/Secao'
import { LinkTexto } from '@/componentes/ui/LinkTexto'
import type { Categoria } from '@/dados/exemplos'
import { CabecalhoSobre } from './CabecalhoSobre'
import { CartaoSobre } from './CartaoSobre'

/** Cada tema leva para o blog já filtrado pela categoria. Temas provisórios. */
const TEMAS = [
  { id: 'tema1', categoria: 'backend' },
  { id: 'tema2', categoria: 'infraestrutura' },
  { id: 'tema3', categoria: 'banco-de-dados' },
] as const satisfies readonly { id: string; categoria: Categoria }[]

export function EstudandoAgora() {
  const { t } = useTranslation()
  return (
    <Secao rotuloId="titulo-estudandoAgora">
      <CabecalhoSobre
        id="titulo-estudandoAgora"
        titulo={t('sobre.estudandoAgora.titulo')}
        destaque={t('sobre.estudandoAgora.destaque')}
      />
      <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
        {TEMAS.map(({ id, categoria }, i) => {
          const nomeCategoria = t(`blogPagina.categorias.${categoria}`)
          return (
            <CartaoSobre
              key={id}
              ordem={i}
              topo={
                <p className="t-mono-rotulo text-texto-suave">
                  {t('sobrePagina.temas.rotulo', {
                    numero: String(i + 1).padStart(2, '0'),
                    assunto: nomeCategoria,
                  })}
                </p>
              }
              titulo={t(`sobrePagina.temas.${id}.titulo`)}
              texto={t(`sobrePagina.temas.${id}.texto`)}
            >
              <LinkTexto
                para={`/blog?categoria=${categoria}`}
                rotulo={t('sobrePagina.temas.lerNoBlogRotulo', { categoria: nomeCategoria })}
              >
                {t('sobrePagina.temas.lerNoBlog')}
              </LinkTexto>
            </CartaoSobre>
          )
        })}
      </ul>
    </Secao>
  )
}
