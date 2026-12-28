import type { VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/cn'
import { estilosBotao } from './estilos-botao'

/** Botão (DESIGN.md, seção 7): Primário, Secundário ou Fantasma; um Primário por bloco. */
type BotaoProps = ComponentProps<'button'> & VariantProps<typeof estilosBotao>

export function Botao({ className, estilo, type = 'button', ...props }: BotaoProps) {
  return <button type={type} className={cn(estilosBotao({ estilo }), className)} {...props} />
}
