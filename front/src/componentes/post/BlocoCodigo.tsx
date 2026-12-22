import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

interface BlocoCodigoProps {
  arquivo: string
  codigo: string
}

type EstadoCopia = 'copiar' | 'copiado' | 'naoCopiou'

/** Código do post: arquivo, copiar e números de linha. Linha longa rola na horizontal, também pelo teclado. */
export function BlocoCodigo({ arquivo, codigo }: BlocoCodigoProps) {
  const { t } = useTranslation()
  const [estado, setEstado] = useState<EstadoCopia>('copiar')

  useEffect(() => {
    if (estado === 'copiar') return
    const espera = window.setTimeout(() => setEstado('copiar'), 2000)
    return () => window.clearTimeout(espera)
  }, [estado])

  async function copiar() {
    try {
      await navigator.clipboard.writeText(codigo)
      setEstado('copiado')
    } catch {
      setEstado('naoCopiou') // sem HTTPS ou sem permissão
    }
  }

  const linhas = codigo.split('\n')
  const Icone = estado === 'copiado' ? Check : Copy

  return (
    <div className="border border-borda bg-superficie">
      <div className="t-mono-micro flex items-center justify-between gap-4 border-b border-borda px-4 py-2 text-texto-suave">
        <span>{arquivo}</span>
        <button
          type="button"
          onClick={copiar}
          aria-label={t('blogPagina.copiarRotulo', { arquivo })}
          className="area-toque inline-flex items-center gap-1.5 uppercase transition-colors duration-(--movimento-rapido) hover:text-texto"
        >
          <Icone aria-hidden className="size-3.5 text-texto" />
          {t(`blogPagina.${estado}`)}
        </button>
        <span role="status" className="sr-only">
          {estado === 'copiar' ? '' : t(`blogPagina.${estado}`)}
        </span>
      </div>
      <div
        role="region"
        tabIndex={0}
        aria-label={t('blogPagina.codigoRotulo', { arquivo })}
        className="t-mono-codigo flex gap-4 overflow-x-auto p-4"
      >
        <pre aria-hidden className="text-right font-[inherit] text-texto-suave select-none">
          {linhas.map((_, i) => i + 1).join('\n')}
        </pre>
        <pre className="font-[inherit] text-texto">
          <code className="font-[inherit]">{codigo}</code>
        </pre>
      </div>
    </div>
  )
}
