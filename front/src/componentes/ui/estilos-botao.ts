import { cva, type VariantProps } from 'class-variance-authority'

/** Botão (DESIGN.md, seção 7): um Primário por bloco. */
export const estilosBotao = cva(
  [
    't-botao inline-flex max-md:min-h-11 items-center justify-center gap-2.5 rounded-pequeno px-5 py-3 select-none',
    'transition-[background-color,box-shadow,color,border-color] duration-(--movimento-rapido) ease-saida',
    'disabled:pointer-events-none aria-disabled:pointer-events-none',
    '[&_svg]:size-4 [&_svg]:shrink-0',
  ],
  {
    variants: {
      estilo: {
        primario: [
          'bg-destaque text-sobre-destaque',
          'hover:bg-destaque-hover hover:shadow-[4px_4px_0_0_#080807]',
          'disabled:bg-destaque/35 aria-disabled:bg-destaque/35',
        ],
        secundario: [
          'border border-texto text-texto',
          'hover:bg-texto hover:text-fundo',
          'disabled:border-borda disabled:text-texto-suave',
        ],
        fantasma: ['text-texto hover:text-destaque', 'disabled:text-texto-suave'],
      },
    },
    defaultVariants: { estilo: 'primario' },
  },
)

export type EstiloBotao = VariantProps<typeof estilosBotao>['estilo']
