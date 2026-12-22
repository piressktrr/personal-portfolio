import { cn } from '@/lib/cn'

interface InterruptorProps {
  /** Nome da técnica que a demo liga e desliga (ex.: "Lock"). */
  tecnica: string
  ligado: boolean
  aoMudar: (ligado: boolean) => void
  className?: string
}

/** Interruptor das demos: role="switch" e ON/OFF escrito (DESIGN.md, seções 7 e 8). */
export function Interruptor({ tecnica, ligado, aoMudar, className }: InterruptorProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={ligado}
      onClick={() => aoMudar(!ligado)}
      className={cn('t-mono-rotulo inline-flex min-h-10 items-center gap-3 text-texto max-md:min-h-11', className)}
    >
      <span
        aria-hidden
        className={cn(
          'flex h-[22px] w-11 items-center border p-[3px] transition-colors duration-(--movimento-rapido)',
          ligado ? 'justify-end border-destaque bg-destaque' : 'justify-start border-borda-controle',
        )}
      >
        <span className={cn('size-3.5', ligado ? 'bg-sobre-destaque' : 'bg-texto-suave')} />
      </span>
      <span>{tecnica}</span>
      <span aria-hidden className={ligado ? 'text-destaque' : 'text-texto-suave'}>
        {ligado ? 'ON' : 'OFF'}
      </span>
    </button>
  )
}
