import { useTranslation } from 'react-i18next'
import { Secao } from '@/componentes/layout/Secao'
import { Citacao } from '@/componentes/post/Citacao'
import { site } from '@/dados/site'
import { Surgir } from '@/movimento'
import { CabecalhoSobre } from './CabecalhoSobre'
import { ColunasHistoria } from './ColunasHistoria'

const MARCOS = ['primeiroCodigo', 'primeiraLinguagem', 'porQueBackend'] as const

export function ComoComecei() {
  const { t } = useTranslation()
  return (
    <Secao rotuloId="titulo-comoComecei">
      <CabecalhoSobre
        id="titulo-comoComecei"
        titulo={t('sobre.comoComecei.titulo')}
        destaque={t('sobre.comoComecei.destaque')}
      />
      <Surgir>
        <ColunasHistoria
          lado={
            <ul className="t-mono-rotulo flex flex-col gap-3 text-texto-suave">
              {MARCOS.map((marco) => (
                <li key={marco}>{t(`sobrePagina.comoComecei.${marco}`)}</li>
              ))}
            </ul>
          }
        >
          <p>{t('sobrePagina.comoComecei.p1')}</p>
          <Citacao texto={t('sobrePagina.comoComecei.citacao')} autor={`${site.nome} ${site.sobrenome}`} />
          <p>{t('sobrePagina.comoComecei.p2')}</p>
        </ColunasHistoria>
      </Surgir>
    </Secao>
  )
}
