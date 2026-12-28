import type { CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'
import { Logo } from '@/componentes/logos/Logo'
import { Rolavel } from '@/componentes/ui/Rolavel'
import { GITHUB, HEATMAP } from '@/dados/exemplos-inicio'
import { cn } from '@/lib/cn'
import { useVisto } from '@/movimento'
import { NotaSincronizacao } from '@/componentes/ui/NotaSincronizacao'
import { dataCurta, localeDe } from '@/lib/datas'

const NIVEL = ['bg-borda', 'bg-heat-1', 'bg-heat-2', 'bg-heat-3', 'bg-heat-4'] as const

/** 07 · GitHub: 8 números do último ano + grade de 53 semanas (front/CLAUDE.md, "Card do GitHub"). */
export function GitHub() {
  const { t, i18n } = useTranslation()
  const { ref, visto } = useVisto<HTMLDivElement>()
  const diaMes = (iso: string) => dataCurta(i18n, iso, false)
  const diaMesAno = (iso: string) => dataCurta(i18n, iso)
  // 2026-12-22 é terça; serve de base para o nome do dia da semana.
  const melhorDia = new Intl.DateTimeFormat(localeDe(i18n), { weekday: 'long', timeZone: 'UTC' })
    .format(new Date(Date.UTC(2026, 11, 20 + GITHUB.melhorDia.dia)))
    .replace(/-feira$/, '')

  const numeros = [
    {
      rotulo: t('inicio.github.ultimoPush'),
      valor: t('inicio.github.haDias', { dias: GITHUB.ultimoPush.dias }),
      nota: GITHUB.ultimoPush.repositorio,
    },
    {
      rotulo: t('inicio.github.diasAtivos'),
      valor: t('inicio.github.diasAtivosValor', { dias: GITHUB.diasAtivos }),
      nota: t('inicio.github.diasAtivosNota', { porcentagem: Math.round((GITHUB.diasAtivos / 365) * 100) }),
    },
    {
      rotulo: t('inicio.github.repositorios'),
      valor: String(GITHUB.repositoriosPublicos),
      nota: t('inicio.github.fixados', { total: GITHUB.fixados }),
    },
    {
      rotulo: t('inicio.github.maiorSequencia'),
      valor: t('inicio.github.dias', { dias: GITHUB.maiorSequencia.dias }),
      nota: t('inicio.github.intervalo', {
        inicio: diaMes(GITHUB.maiorSequencia.inicio),
        fim: diaMesAno(GITHUB.maiorSequencia.fim),
      }),
    },
    {
      rotulo: t('inicio.github.sequenciaAtual'),
      valor: t('inicio.github.dias', { dias: GITHUB.sequenciaAtual.dias }),
      nota: t('inicio.github.desde', { data: diaMes(GITHUB.sequenciaAtual.desde) }),
    },
    {
      rotulo: t('inicio.github.melhorDia'),
      valor: melhorDia,
      nota: t('inicio.github.porcentagemCommits', { porcentagem: GITHUB.melhorDia.porcentagem }),
    },
    {
      rotulo: t('inicio.github.recorde'),
      valor: t('inicio.github.commits', { total: GITHUB.recorde.commits }),
      nota: diaMesAno(GITHUB.recorde.data),
    },
    {
      rotulo: t('inicio.github.linguagem'),
      valor: GITHUB.linguagem.nome,
      nota: t('inicio.github.porcentagemCodigo', { porcentagem: GITHUB.linguagem.porcentagem }),
    },
  ]

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-6 border border-borda bg-superficie p-4 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="t-mono-micro flex items-center gap-2 text-texto">
            <Logo id="github" className="size-4" />
            {t('inicio.github.conta', { usuario: GITHUB.usuario })}
          </p>
          <p className="t-mono-micro text-texto-suave">
            {t('inicio.github.contribuicoes', { total: GITHUB.contribuicoes })}
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {numeros.map((n) => (
            <div key={n.rotulo} className="flex flex-col gap-2 border border-borda p-3 md:p-4">
              <dt className="t-mono-micro text-texto-suave">{n.rotulo}</dt>
              <dd className="t-titulo-l text-texto max-md:text-[1.875rem]">{n.valor}</dd>
              <dd className="t-mono-micro text-texto-suave">{n.nota}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-col gap-3">
          <Rolavel rotulo={t('inicio.github.areaGrade')} comecarNoFim className="pb-2">
            <div
              ref={ref}
              data-visto={visto}
              role="img"
              aria-label={t('inicio.github.rotuloGrade', { total: GITHUB.contribuicoes })}
              className="cascata grid min-w-[640px] grid-cols-[repeat(53,minmax(0,1fr))] gap-[3px]"
            >
              {/* A grade é fixa (sem reordenar), então posição serve de chave. */}
              {HEATMAP.map((semana, s) => (
                <span key={s} className="cascata-coluna grid gap-[3px]" style={{ '--coluna': s } as CSSProperties}>
                  {semana.map((nivel, d) => (
                    <span key={d} className={cn('aspect-square', NIVEL[nivel])} />
                  ))}
                </span>
              ))}
            </div>
          </Rolavel>
          <div aria-hidden className="t-mono-micro flex items-center justify-end gap-1.5 text-texto-suave">
            <span className="mr-1">{t('inicio.github.menos')}</span>
            {NIVEL.map((classe) => (
              <span key={classe} className={cn('size-2.5', classe)} />
            ))}
            <span className="ml-1">{t('inicio.github.mais')}</span>
          </div>
        </div>
      </div>
      <NotaSincronizacao />
    </div>
  )
}
