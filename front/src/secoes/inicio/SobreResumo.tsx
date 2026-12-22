import { useTranslation } from 'react-i18next'
import { LinkTexto } from '@/componentes/ui/LinkTexto'

/** 01 · Sobre: apresentação em alguns parágrafos (sem limite de tamanho) e o link para a Trajetória. */
export function SobreResumo() {
  const { t } = useTranslation()
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,var(--layout-texto))_1fr] lg:gap-16">
      <div className="flex max-w-(--layout-texto) flex-col gap-5">
        {t('inicio.sobre.paragrafos', { returnObjects: true }).map((paragrafo, i) => (
          <p key={i} className="t-corpo-l text-texto">
            {paragrafo}
          </p>
        ))}
      </div>
      <div className="flex flex-col items-start gap-4">
        <p className="t-mono-micro text-texto-suave">{t('inicio.sobre.foraDoTerminal')}</p>
        <LinkTexto para="/sobre">{t('inicio.sobre.lerTrajetoria')}</LinkTexto>
      </div>
    </div>
  )
}
