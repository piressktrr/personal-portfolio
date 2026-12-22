import { cn } from '@/lib/cn'

interface CitacaoProps {
  texto: string
  autor: string
  className?: string
}

/** Citação com o traço na cor de destaque (DESIGN.md, seção 7). */
export function Citacao({ texto, autor, className }: CitacaoProps) {
  return (
    <figure className="flex flex-col gap-2 border-l-[3px] border-destaque pl-6">
      <blockquote className={cn('t-serif-citacao max-w-[640px] text-texto', className)}>{texto}</blockquote>
      <figcaption className="t-mono-micro text-texto-suave">— {autor}</figcaption>
    </figure>
  )
}
