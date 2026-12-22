import { useTranslation } from 'react-i18next'
import { LinkTexto } from '@/componentes/ui/LinkTexto'

/** 01 · Sobre: resumo curto e o link para a página Sobre mim. */
export function SobreResumo() {
  const { t } = useTranslation()
  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
      <p className="t-corpo-l max-w-(--layout-texto) text-texto">{t('inicio.sobre.texto')}</p>
      <div className="flex flex-col items-start gap-4">
        <p className="t-mono-micro text-texto-suave">{t('inicio.sobre.foraDoTerminal')}</p>
        <LinkTexto para="/sobre">{t('inicio.sobre.lerTrajetoria')}</LinkTexto>
      </div>
    </div>
  )
}
