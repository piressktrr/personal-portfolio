import { useTranslation } from 'react-i18next'

/** Primeiro item do Tab: o menu tem 11 links antes da página (revisão de acessibilidade). */
export function PularParaConteudo() {
  const { t } = useTranslation()
  return (
    <a
      href="#conteudo"
      className="t-mono-rotulo fixed top-2 left-2 z-[60] -translate-y-24 bg-destaque px-4 py-3 text-sobre-destaque focus:translate-y-0"
    >
      {t('geral.pularParaConteudo')}
    </a>
  )
}
