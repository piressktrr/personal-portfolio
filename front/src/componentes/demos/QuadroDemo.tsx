import { cn } from '@/lib/cn'

/** Quadradinhos da demo, um por pessoa ou requisição. Decorativo: os números estão no resultado. */
export function QuadroDemo({ cores }: { cores: string[] }) {
  return (
    <div aria-hidden className="flex flex-1 flex-wrap content-start gap-1">
      {cores.map((cor, i) => (
        <span key={i} className={cn('size-3.5 transition-colors duration-(--movimento-rapido)', cor)} />
      ))}
    </div>
  )
}
