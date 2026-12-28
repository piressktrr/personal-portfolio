import { Surgir } from '@/movimento'

export interface ItemLinhaDoTempo {
  chave: string
  periodo: string
  tipo: string
  titulo: string
  instituicao: string
  texto: string
}

/** Linha do tempo de Formação e Experiência: período em mono à esquerda, título, instituição em serif e texto. */
export function LinhaDoTempo({ itens }: { itens: ItemLinhaDoTempo[] }) {
  return (
    <ol className="flex flex-col">
      {itens.map((item, i) => (
        <li key={item.chave}>
          <Surgir
            ordem={i}
            className="grid gap-3 border-t border-borda py-8 md:grid-cols-[180px_minmax(0,1fr)] md:gap-8 lg:py-10"
          >
            <div className="flex flex-col gap-1.5">
              <p className="t-mono-micro text-destaque">{item.periodo}</p>
              <p className="t-mono-micro text-texto-suave">{item.tipo}</p>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="t-titulo-m text-texto">{item.titulo}</h3>
              <p className="t-serif-citacao text-texto-suave max-md:text-2xl">{item.instituicao}</p>
              <p className="t-corpo-s max-w-(--layout-texto) text-texto-suave">{item.texto}</p>
            </div>
          </Surgir>
        </li>
      ))}
    </ol>
  )
}
