import { useTranslation } from 'react-i18next'
import type { Categoria } from '@/dados/exemplos'

/** Categoria do post em pastel, sem "#": não é uma tag de tecnologia. */
export function EtiquetaCategoria({ categoria }: { categoria: Categoria }) {
  const { t } = useTranslation()
  return (
    <span className="t-mono-tag inline-flex items-center rounded-pilula bg-pastel-a px-2 py-1 text-pastel-texto">
      {t(`blogPagina.categorias.${categoria}`)}
    </span>
  )
}
