import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { FiguraAscii } from '@/ascii/FiguraAscii'
import { estilosBotao } from '@/componentes/ui/estilos-botao'
import { site } from '@/dados/site'
import { fimDoBoot } from '@/movimento'
import { LinkCurriculo } from './LinkCurriculo'

/**
 * Topo da página principal: foto + nome, a frase em duas fontes, a subfrase e os botões.
 * À direita, a figura em ASCII (mascotes) se monta quando a abertura termina.
 */
export function Topo() {
  const { t } = useTranslation()
  const frase = t('inicio.topo.frase', { returnObjects: true })

  return (
    <section aria-labelledby="titulo-topo" className="bg-fundo px-5 py-12 md:px-10 lg:px-16 lg:py-16 tela-baixa:py-6">
      <div className="mx-auto grid max-w-(--layout-conteudo) items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.75fr)]">
        <div className="flex flex-col gap-8 tela-baixa:gap-5">
          <div className="flex items-end gap-5 md:gap-6">
            {/* Foto provisória: o Pedro manda a foto final (front/CLAUDE.md). */}
            <div
              role="img"
              aria-label={t('inicio.topo.foto')}
              className="flex h-[132px] w-[106px] shrink-0 items-end border-2 border-texto-suave bg-superficie p-2 md:h-[200px] md:w-[160px] md:p-3 tela-baixa:aspect-4/5 tela-baixa:h-[clamp(76px,36vh-154px,200px)] tela-baixa:w-auto tela-baixa:p-2"
            >
              <span aria-hidden className="t-mono-micro text-texto-suave">
                {t('inicio.topo.foto')}
              </span>
            </div>
            <div className="flex flex-col gap-2 pb-2 md:pb-12 tela-baixa:pb-2">
              <p className="t-titulo-l text-texto max-md:text-[2rem]">
                {site.nome} {site.sobrenome}
              </p>
              <p className="t-mono-micro text-texto-suave">{t('inicio.topo.papel')}</p>
            </div>
          </div>

          <h1 id="titulo-topo" className="flex flex-col gap-1 text-texto">
            {frase.map((linha) => (
              <span key={linha.destaque} className="flex flex-wrap items-baseline gap-x-3 md:gap-x-4">
                <span className="t-display-l tela-baixa:text-[clamp(3rem,min(6.6vw,10vh),6rem)]">{linha.texto}</span>{' '}
                <span className="t-serif-destaque brilho text-destaque">{linha.destaque}</span>
              </span>
            ))}
          </h1>

          <p className="t-corpo-l max-w-[52ch] text-texto-suave">{t('inicio.topo.subfrase')}</p>

          <div className="flex flex-wrap gap-4">
            <a href="#projetos" className={estilosBotao({ estilo: 'primario' })}>
              {t('inicio.topo.verProjetos')}
              <ArrowRight aria-hidden />
            </a>
            <LinkCurriculo>{t('inicio.topo.baixarCurriculo')}</LinkCurriculo>
          </div>
        </div>

        <div data-slot="figura-ascii" className="w-[230px] justify-self-center lg:w-[363px]">
          <FiguraAscii quando={fimDoBoot} />
        </div>
      </div>
    </section>
  )
}
