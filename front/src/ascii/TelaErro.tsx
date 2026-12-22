import type { ReactNode } from 'react'
import { Secao } from '@/componentes/layout/Secao'
import { TerminalErro, type LinhaTerminal } from './TerminalErro'

interface TelaErroProps {
  ilustracao: ReactNode
  terminal: LinhaTerminal[]
  codigo: string
  titulo: string
  texto: string
  /** Botões e, se houver, a nota abaixo deles. */
  children: ReactNode
}

/** Estrutura das telas 404 e 50X: ilustração à esquerda (acima, no celular) e o texto à direita. */
export function TelaErro({ ilustracao, terminal, codigo, titulo, texto, children }: TelaErroProps) {
  return (
    <Secao className="border-t-0 lg:py-40">
      <div className="mx-auto grid grid-cols-[minmax(0,1fr)] items-center gap-8 lg:grid-cols-[360px_minmax(0,680px)] lg:gap-16">
        <div data-slot="ilustracao-erro">{ilustracao}</div>
        <div className="flex flex-col items-start gap-6">
          <div className="flex max-w-full flex-col gap-3">
            <TerminalErro linhas={terminal} />
            <h1 className="flex flex-wrap items-baseline gap-x-5 gap-y-3">
              <span className="t-display-xl text-texto">{codigo}</span>{' '}
              <span className="t-serif-destaque text-destaque">{titulo}</span>
            </h1>
          </div>
          <p className="t-corpo-l max-w-[520px] text-texto-suave">{texto}</p>
          {children}
        </div>
      </div>
    </Secao>
  )
}
