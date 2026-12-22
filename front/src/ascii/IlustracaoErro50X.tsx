import { useTranslation } from 'react-i18next'
import { BichoAscii } from './BichoAscii'
import './ascii.css'

const ERRO = 'var(--cor-status-erro)'
const OK = 'var(--cor-status-concluido)'
const DESTAQUE = 'var(--cor-destaque)'
const APAGADO = 'var(--cor-borda)'

/** Unidades do rack, de cima para baixo: [y, LED da esquerda, LED da direita]. */
const UNIDADES = [
  [74.5, OK, DESTAQUE],
  [134.5, ERRO, ERRO],
  [194.5, OK, DESTAQUE],
  [254.5, APAGADO, DESTAQUE],
] as const
const UNIDADE_COM_ERRO = 1

/** Fumaça: [cx, cy, r]. */
const FUMACA = [
  [159, 49, 9],
  [183, 37, 7],
  [208, 54, 10],
  [171, 25, 5],
  [216, 32, 6],
] as const

/** 50X: o rack do servidor falhando, com o cachorro de plantão ao lado (DESIGN.md, seção 7). */
export function IlustracaoErro50X({ codigo }: { codigo: number }) {
  const { t } = useTranslation()
  return (
    <div role="img" aria-label={t('ascii.servidor.ilustracao')} className="ilustracao-erro">
      <svg viewBox="0 0 360 420" fill="none" aria-hidden="true" focusable="false">
        <g fill="var(--cor-texto-suave)">
          {FUMACA.map(([cx, cy, r], i) => (
            <circle key={i} className="erro-fumaca" cx={cx} cy={cy} r={r} style={{ animationDelay: `${i * -80}ms` }} />
          ))}
        </g>
        <g className="erro-rack">
          <rect x="91" y="61" width="178" height="258" rx="3" fill="var(--cor-superficie)" stroke="var(--cor-texto)" strokeWidth="2" />
          {UNIDADES.map(([y, led1, led2], i) => {
            const comErro = i === UNIDADE_COM_ERRO
            return (
              <g key={y}>
                <rect x="104.5" y={y} width="151" height="49" rx="1.5" fill="var(--cor-fundo)" stroke={comErro ? ERRO : APAGADO} />
                <path d={`M114 ${y + 12.5}h40m-40 7h40m-40 7h40m-40 7h40`} stroke={APAGADO} strokeWidth="2" />
                {comErro ? (
                  <text className="erro-pisca" x="164" y={y + 27.4} fontSize="12" fill={ERRO}>
                    ERR {codigo}
                  </text>
                ) : (
                  <rect x="164.5" y={y + 18} width="43" height="13" rx="0.5" stroke={APAGADO} />
                )}
                <g className={comErro ? 'erro-pisca' : undefined}>
                  <circle cx="230" cy={y + 23.5} r="4" fill={led1} />
                  <circle cx="244" cy={y + 23.5} r="4" fill={led2} />
                </g>
              </g>
            )
          })}
          <path d="M104 320h20v8h-20zM236 320h20v8h-20z" fill="var(--cor-texto-suave)" />
        </g>
        <g className="erro-faiscas" fill={DESTAQUE}>
          <text x="280" y="142" fontSize="16">*</text>
          <text x="290" y="127.8" fontSize="18">·</text>
          <text x="72" y="150.8" fontSize="12">*</text>
        </g>
        <text x="90" y="358.7" fontSize="10" letterSpacing="0.1em" fill="var(--cor-texto-suave)">
          {t('ascii.servidor.legenda')}
        </text>
      </svg>
      <BichoAscii qual="cachorro" />
    </div>
  )
}
