import type { BlocoPost } from '@/dados/exemplos'
import { BlocoCodigo } from './BlocoCodigo'
import { Citacao } from './Citacao'
import { GradeMidia } from './GradeMidia'

function Bloco({ bloco }: { bloco: BlocoPost }) {
  switch (bloco.tipo) {
    case 'paragrafo':
      return (
        <p lang="pt-BR" className="t-corpo-l text-texto">
          {bloco.texto}
        </p>
      )
    case 'titulo':
      return (
        <h2 lang="pt-BR" className="t-titulo-m text-texto">
          {bloco.texto}
        </h2>
      )
    case 'lista':
      return (
        <ul lang="pt-BR" className="t-corpo-l list-disc pl-5 text-texto">
          {bloco.itens.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )
    case 'codigo':
      return <BlocoCodigo arquivo={bloco.arquivo} codigo={bloco.codigo} />
    case 'citacao':
      return (
        <div lang="pt-BR">
          <Citacao texto={bloco.texto} autor={bloco.autor} className="max-md:text-[1.5rem]" />
        </div>
      )
    case 'midia':
      return <GradeMidia itens={bloco.itens} legenda={bloco.legenda} />
  }
}

/** Corpo do post. O lang="pt-BR" fica em cada texto: botões e rótulos seguem o idioma da interface. */
export function ConteudoPost({ blocos }: { blocos: BlocoPost[] }) {
  return blocos.map((bloco, i) => <Bloco key={i} bloco={bloco} />)
}
