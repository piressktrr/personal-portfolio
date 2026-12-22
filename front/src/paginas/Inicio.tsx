import { useTranslation } from 'react-i18next'
import { CabecalhoSecao } from '@/componentes/layout/CabecalhoSecao'
import { Secao } from '@/componentes/layout/Secao'
import { SECOES } from '@/dados/navegacao'

/**
 * Página principal: topo + as 9 seções na ordem do menu.
 * Esqueleto da base: cada seção ganha o conteúdo na frente "telas da página principal".
 */
export function Inicio() {
  const { t } = useTranslation()
  return (
    <>
      <section aria-labelledby="titulo-topo" className="bg-fundo px-5 py-16 md:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-(--layout-conteudo)">
          <h1 id="titulo-topo" className="t-display-xl max-w-[12ch] text-texto">
            Desenho <span className="t-serif-destaque normal-case">arquiteturas,</span> estruturo{' '}
            <span className="t-serif-destaque normal-case">sistemas</span> e cuido da{' '}
            <span className="t-serif-destaque normal-case">entrega.</span>
          </h1>
        </div>
      </section>
      {SECOES.map((id) => (
        <Secao key={id} id={id} rotuloId={`titulo-${id}`}>
          <CabecalhoSecao
            id={`titulo-${id}`}
            referencia={t(`secoes.${id}.referencia`)}
            titulo={t(`secoes.${id}.titulo`)}
            destaque={t(`secoes.${id}.destaque`)}
          />
          <p className="t-corpo-m text-texto-suave">{t('provisorio.emConstrucao')}</p>
        </Secao>
      ))}
    </>
  )
}
