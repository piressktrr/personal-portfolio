import { TituloDigitado } from '@/movimento'

interface CabecalhoSobreProps {
  id: string
  titulo: string
  destaque: string
  /** h1 só no primeiro bloco da página. */
  nivel?: 1 | 2
}

/** Título dos blocos da página Sobre: igual ao CabecalhoSecao, sem a linha de referência (Figma). */
export function CabecalhoSobre({ id, titulo, destaque, nivel = 2 }: CabecalhoSobreProps) {
  const Titulo = nivel === 1 ? 'h1' : 'h2'
  return (
    <Titulo id={id} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 pt-2 max-md:[&>span]:leading-[1.05]">
      <TituloDigitado
        partes={[
          { texto: titulo, className: 't-display-l text-texto' },
          { texto: destaque, className: 't-serif-destaque text-destaque brilho' },
        ]}
      />
    </Titulo>
  )
}
