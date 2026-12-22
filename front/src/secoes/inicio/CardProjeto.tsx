import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { BadgeStatus } from '@/componentes/ui/BadgeStatus'
import { estilosBotao } from '@/componentes/ui/estilos-botao'
import { Tag } from '@/componentes/ui/Tag'
import type { ProjetoExemplo } from '@/dados/exemplos-inicio'
import { cn } from '@/lib/cn'

/**
 * Card de projeto (DESIGN.md, seção 7): texto + status + progresso (RN-08) + tags + "Ver código".
 * Com simulação, o espaço da demo fica à direita (abaixo no celular); quem entrega a demo é a frente "demos".
 */
export function CardProjeto({ projeto }: { projeto: ProjetoExemplo }) {
  const { t } = useTranslation()
  const titulo = t(`inicio.projetos.itens.${projeto.id}.titulo`)
  const idTitulo = `projeto-${projeto.id}`
  const [principal, ...outras] = projeto.tags

  return (
    <article
      aria-labelledby={idTitulo}
      className={cn(
        'grid gap-8 border border-borda bg-superficie p-5 md:p-8',
        projeto.demo && 'lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] lg:gap-10',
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

        <h3 id={idTitulo} className="t-titulo-l max-w-[16ch] text-texto max-md:text-[2rem]">
          {titulo}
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

      {projeto.demo && (
        /* Espaço da simulação; a revisão encaixa aqui o componente da frente "demos". */
        <div data-slot="demo-projeto" data-demo={projeto.demo} className="min-h-[280px] border border-borda bg-fundo" />
      )}
    </article>
  )
}
