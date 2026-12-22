import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { DemoBilheteria, DemoServidorComFila } from '@/componentes/demos'
import { BadgeStatus } from '@/componentes/ui/BadgeStatus'
import { estilosBotao } from '@/componentes/ui/estilos-botao'
import { Tag } from '@/componentes/ui/Tag'
import type { ProjetoExemplo } from '@/dados/exemplos-inicio'
import { cn } from '@/lib/cn'
import { DECODIFICAR_CARD, TextoDecodificado, useDecodificar } from '@/movimento'

const DEMOS = { bilheteria: DemoBilheteria, 'servidor-fila': DemoServidorComFila }

/**
 * Card de projeto (DESIGN.md, seção 7): texto + status + progresso (RN-08) + tags + "Ver código".
 * Com simulação, a demo fica à direita (abaixo no celular).
 */
export function CardProjeto({ projeto }: { projeto: ProjetoExemplo }) {
  const { t } = useTranslation()
  const titulo = t(`inicio.projetos.itens.${projeto.id}.titulo`)
  const idTitulo = `projeto-${projeto.id}`
  const [principal, ...outras] = projeto.tags
  const Demo = projeto.demo && DEMOS[projeto.demo]
  const { eventos, controle } = useDecodificar(DECODIFICAR_CARD)

  return (
    <article
      {...eventos}
      aria-labelledby={idTitulo}
      className={cn(
        'grid gap-8 border border-borda bg-superficie p-5 transition-colors duration-(--movimento-rapido) active:border-destaque md:p-8',
        Demo && 'lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-10',
      )}
    >
      <div className="flex flex-col gap-5">
        <div className="flex flex-wrap items-center gap-3">
          <p className="t-mono-micro text-destaque">
            {t('inicio.projetos.projeto', { numero: String(projeto.numero).padStart(2, '0'), ano: projeto.ano })}
          </p>
          <BadgeStatus status={projeto.status} className="t-mono-micro border border-borda px-2 py-1">
            {t(`inicio.projetos.status.${projeto.status}`)}
          </BadgeStatus>
        </div>

        <h3 id={idTitulo} className="t-titulo-l max-w-[22ch] text-texto max-md:text-[2rem]">
          <TextoDecodificado texto={titulo} controle={controle} />
        </h3>
        <p className="t-corpo-s max-w-[56ch] text-texto-suave">{t(`inicio.projetos.itens.${projeto.id}.descricao`)}</p>

        <div className="flex flex-col gap-2">
          <div aria-hidden className="t-mono-micro flex justify-between text-texto-suave">
            <span>{t('inicio.projetos.progresso')}</span>
            <span className="text-texto">{projeto.progresso}%</span>
          </div>
          <div
            role="progressbar"
            aria-label={t('inicio.projetos.progresso')}
            aria-valuenow={projeto.progresso}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-1 w-full bg-borda"
          >
            <div className="h-full bg-destaque" style={{ width: `${projeto.progresso}%` }} />
          </div>
        </div>

        <ul className="flex flex-wrap gap-2">
          <li>
            <Tag preenchida className="border-pastel-a bg-pastel-a text-pastel-texto">
              {principal}
            </Tag>
          </li>
          {outras.map((tag) => (
            <li key={tag}>
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>

        <a
          href={projeto.repositorio}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t('inicio.projetos.verCodigoDe', { titulo })} ${t('geral.abreEmNovaAba')}`}
          className={cn(estilosBotao({ estilo: 'secundario' }), 'self-start')}
        >
          {t('inicio.projetos.verCodigo')}
          <ArrowRight aria-hidden />
        </a>
      </div>

      {Demo && (
        <div data-slot="demo-projeto" className="min-w-0">
          <Demo />
        </div>
      )}
    </article>
  )
}
