import { useTranslation } from 'react-i18next'
import { CabecalhoSecao } from '@/componentes/layout/CabecalhoSecao'
import { Secao } from '@/componentes/layout/Secao'

const BLOCOS = ['trajetoria', 'comoComecei', 'estudandoAgora', 'foraDoTerminal'] as const

/** Página Sobre mim: trajetória completa (esqueleto; conteúdo na frente "telas das páginas"). */
export function Sobre() {
  const { t } = useTranslation()
  return (
    <>
      {BLOCOS.map((bloco, i) => (
        <Secao key={bloco} rotuloId={`titulo-${bloco}`} className={i === 0 ? 'border-t-0' : undefined}>
          <CabecalhoSecao
            id={`titulo-${bloco}`}
            nivel={i === 0 ? 1 : 2}
            referencia={t(`sobre.${bloco}.referencia`)}
            titulo={t(`sobre.${bloco}.titulo`)}
            destaque={t(`sobre.${bloco}.destaque`)}
          />
          <p className="t-corpo-m text-texto-suave">{t('provisorio.emConstrucao')}</p>
        </Secao>
      ))}
    </>
  )
}
