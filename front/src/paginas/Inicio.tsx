import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { CabecalhoSecao } from '@/componentes/layout/CabecalhoSecao'
import { Secao } from '@/componentes/layout/Secao'
import type { IdSecao } from '@/dados/navegacao'
import { Surgir } from '@/movimento'
import { Contato } from '@/secoes/inicio/Contato'
import { Experiencia, Formacao } from '@/secoes/inicio/Formacao'
import { GitHub } from '@/secoes/inicio/GitHub'
import { Infraestrutura } from '@/secoes/inicio/Infraestrutura'
import { Principios } from '@/secoes/inicio/Principios'
import { Projetos } from '@/secoes/inicio/Projetos'
import { SobreResumo } from '@/secoes/inicio/SobreResumo'
import { Stack } from '@/secoes/inicio/Stack'
import { Topo } from '@/secoes/inicio/Topo'

/**
 * Conteúdo de cada seção, na ordem do menu 01 → 09 (dados/navegacao.ts).
 * As listas (projetos, linha do tempo, princípios) fazem cada item surgir por conta própria.
 */
const CONTEUDO: Record<IdSecao, () => ReactNode> = {
  sobre: () => (
    <Surgir>
      <SobreResumo />
    </Surgir>
  ),
  stack: () => (
    <Surgir>
      <Stack />
    </Surgir>
  ),
  projetos: () => <Projetos />,
  formacao: () => <Formacao />,
  experiencia: () => <Experiencia />,
  principios: () => <Principios />,
  github: () => (
    <Surgir>
      <GitHub />
    </Surgir>
  ),
  infraestrutura: () => (
    <Surgir>
      <Infraestrutura />
    </Surgir>
  ),
  contato: () => (
    <Surgir>
      <Contato />
    </Surgir>
  ),
}

/** Página principal: topo + as 9 seções. */
export function Inicio() {
  const { t } = useTranslation()
  return (
    <>
      <Topo />
      {(Object.keys(CONTEUDO) as IdSecao[]).map((id) => (
        <Secao key={id} id={id} rotuloId={`titulo-${id}`}>
          <CabecalhoSecao
            id={`titulo-${id}`}
            referencia={t(`secoes.${id}.referencia`)}
            titulo={t(`secoes.${id}.titulo`)}
            destaque={t(`secoes.${id}.destaque`)}
          />
          {CONTEUDO[id]()}
        </Secao>
      ))}
    </>
  )
}
