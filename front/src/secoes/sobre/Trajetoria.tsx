import { useTranslation } from 'react-i18next'
import { Secao } from '@/componentes/layout/Secao'
import { Citacao } from '@/componentes/post/Citacao'
import { site } from '@/dados/site'
import { CabecalhoSobre } from './CabecalhoSobre'
import { ColunasHistoria } from './ColunasHistoria'

export function Trajetoria() {
  const { t } = useTranslation()
  return (
    <Secao rotuloId="titulo-trajetoria" className="border-t-0">
      <CabecalhoSobre
        id="titulo-trajetoria"
        nivel={1}
        titulo={t('sobre.trajetoria.titulo')}
        destaque={t('sobre.trajetoria.destaque')}
      />
      <ColunasHistoria
        lado={
          <div className="flex flex-col gap-4">
            {/* Espaço da foto (4:5) até o Pedro mandar a definitiva. */}
            <div className="flex h-[300px] w-60 items-end border-[3px] border-texto bg-superficie p-3">
              <span className="t-mono-micro text-[0.9375rem] text-texto-suave">{t('sobrePagina.foto')}</span>
            </div>
            <p className="t-mono-micro text-texto-suave">{t('sobrePagina.legendaFoto')}</p>
          </div>
        }
      >
        <p>{t('sobrePagina.trajetoria.p1')}</p>
        <Citacao texto={t('sobrePagina.trajetoria.citacao')} autor={`${site.nome} ${site.sobrenome}`} />
        <p>{t('sobrePagina.trajetoria.p2')}</p>
        <p>{t('sobrePagina.trajetoria.p3')}</p>
      </ColunasHistoria>
    </Secao>
  )
}
