import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'

type BotaoIconeProps = ComponentProps<'button'> & {
  /** Obrigatório: o botão só tem ícone, então o leitor de tela lê este texto. */
  'aria-label': string
}

/** Botão de ícone: 40×40, contorno em --cor-borda-controle (DESIGN.md, seções 7 e 8). */
export function BotaoIcone({ className, type = 'button', ...props }: BotaoIconeProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex size-10 items-center justify-center rounded-pequeno border border-borda-controle text-texto',
        'transition-colors duration-(--movimento-rapido) ease-saida hover:border-texto',
        '[&_svg]:size-5 [&_svg]:shrink-0',
        'area-toque',
        className,
      )}
      {...props}
    />
  )
}
