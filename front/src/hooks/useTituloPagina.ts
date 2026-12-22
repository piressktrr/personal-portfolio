import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

/** Título da aba da página ("Blog · Pedro Pires"). Ao sair, volta o título geral do site. */
export function useTituloPagina(titulo: string) {
  const { t, i18n } = useTranslation()
  useEffect(() => {
    document.title = `${titulo} · Pedro Pires`
    return () => {
      document.title = t('meta.titulo')
    }
  }, [titulo, t, i18n.language])
}
