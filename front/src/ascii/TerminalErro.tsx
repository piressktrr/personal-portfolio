import './ascii.css'

export interface LinhaTerminal {
  texto: string
  /** A linha do erro em si, na cor de destaque. */
  erro?: boolean
}

/** Saída de terminal das telas de erro. Decorativa: o título e o texto da página já dizem o que houve. */
export function TerminalErro({ linhas }: { linhas: LinhaTerminal[] }) {
  return (
    <pre aria-hidden="true" className="terminal-erro">
      {linhas.map(({ texto, erro }, i) => (
        <span key={i} className={erro ? 'text-destaque' : undefined} style={{ animationDelay: `${250 + i * 320}ms` }}>
          {texto}
        </span>
      ))}
    </pre>
  )
}
