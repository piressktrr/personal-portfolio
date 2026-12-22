import { useTranslation } from 'react-i18next'
import { PRINCIPIOS } from '@/dados/exemplos-inicio'
import { Surgir } from '@/movimento'

/** 06 · Princípios: três colunas com número em destaque. */
export function Principios() {
  const { t } = useTranslation()
  return (
    <ol className="grid gap-10 md:grid-cols-3 md:gap-6">
      {PRINCIPIOS.map((chave, i) => (
        <li key={chave}>
          <Surgir ordem={i} className="flex flex-col gap-3 border-t border-borda-controle pt-5">
            <span aria-hidden className="t-display-m text-destaque">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="t-titulo-m text-texto">{t(`inicio.principios.${chave}.titulo`)}</h3>
            <p className="t-corpo-s text-texto-suave">{t(`inicio.principios.${chave}.texto`)}</p>
          </Surgir>
        </li>
      ))}
    </ol>
  )
}
