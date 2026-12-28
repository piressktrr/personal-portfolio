import { cn } from '@/lib/cn'
import { TituloDigitado } from '@/movimento'

interface CabecalhoSecaoProps {
  /** Rótulo mono à direita (ex.: "Projetos · seleção 2026"). */
  referencia: string
  /** Parte em display caixa-alta. */
  titulo: string
  /** Palavra em serif itálica na cor de destaque. */
  destaque: string
  /** h1 numa página própria (Sobre, Blog); h2 nas seções da página longa. */
  nivel?: 1 | 2
  id?: string
  className?: string
}

/**
 * Cabeçalho de seção (DESIGN.md, seção 7): linha fina com a referência à direita
 * e o título em duas fontes num único h1/h2. Sem "Folha 0X / 09".
 * Nada de overflow: hidden aqui, para não cortar acento (seção 8).
 */
export function CabecalhoSecao({ referencia, titulo, destaque, nivel = 2, id, className }: CabecalhoSecaoProps) {
  const Titulo = nivel === 1 ? 'h1' : 'h2'
  return (
    <header className={cn('flex flex-col gap-4', className)}>
      <div className="flex justify-end border-b border-texto-suave pb-2">
        <p className="t-mono-rotulo text-texto-suave">{referencia}</p>
      </div>
      <Titulo id={id} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 pt-2 max-md:[&>span]:leading-[1.05]">
        <TituloDigitado
          partes={[
            { texto: titulo, className: 't-display-l text-texto' },
            { texto: destaque, className: 't-serif-destaque text-destaque brilho' },
          ]}
        />
      </Titulo>
    </header>
  )
}
