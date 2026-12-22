import type { ReactNode } from 'react'

/** Coluna de apoio (foto, marcos) ao lado do texto; no celular, uma embaixo da outra. */
export function ColunasHistoria({ lado, children }: { lado: ReactNode; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-8 md:flex-row md:gap-12 lg:gap-24">
      <div className="shrink-0">{lado}</div>
      <div className="t-corpo-l flex max-w-(--layout-texto) flex-col gap-6 text-texto">{children}</div>
    </div>
  )
}
