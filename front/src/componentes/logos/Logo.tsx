import { cn } from '@/lib/cn'
import { LOGOS, type IdLogo } from './caminhos-logos'

interface LogoProps {
  id: IdLogo
  className?: string
  /** Por padrão o logo é decorativo (o nome da tecnologia já está escrito ao lado). */
  rotulo?: string
}

/** Logo oficial de tecnologia, monocromático em currentColor. */
export function Logo({ id, className, rotulo }: LogoProps) {
  const { caminhos } = LOGOS[id]
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={cn('size-4 shrink-0', className)}
      role={rotulo ? 'img' : undefined}
      aria-label={rotulo}
      aria-hidden={rotulo ? undefined : true}
      focusable="false"
    >
      {caminhos.map((c) => (
        <path key={c.d.slice(0, 24)} d={c.d} opacity={c.opacity} />
      ))}
    </svg>
  )
}
