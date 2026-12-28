import { useTranslation } from 'react-i18next'
import { BichoAscii } from './BichoAscii'
import './ascii.css'

/** Estática da tela do monitor. */
const RUIDO = [
  "   `· :  ',` .  ' '        :·· `-   .,  ' - ",
  ":,:        : , ·: .     - .,   -..   ': ::  ",
  "`''.   ·  :·.:`'   .        '       .   -  ·",
  " :   ,  .  ',,· -:·   ' .,   ''   `:, ,  · .",
  "    :     `,  :  '     .'   -.  .:    ''   `",
  "  .  `.'   .      : ,:  ,  ::    : ::'-    ,",
  " -`' '   ,' '.  . `-, ·  :·  ' -  ,'. .    ,",
  " - ,  .: .` : '`   ·   `       -':  :-  :   ",
  " -     - '':  : . .. ``  ` · '.  -  ,    -  ",
  " .   . ,   .      ,     :·   :.'`  '    -'` ",
  "·  -   ,·    -: -  :     -  `-, - -`'''   - ",
  ".-'· :`  .  `   : .:    ·   , ·   `. ::   ' ",
  "    , ,  `: ,   .·  -  · -.-        ` '  .  ",
]

/** 404: o computador de quem visita ficou sem sinal, porque o gato puxou o cabo (DESIGN.md, seção 7). */
export function IlustracaoErro404() {
  const { t } = useTranslation()
  return (
    <div role="img" aria-label={t('ascii.naoEncontrada.ilustracao')} className="ilustracao-erro">
      <svg viewBox="0 0 360 420" fill="none" aria-hidden="true" focusable="false">
        <rect x="41" y="41" width="278" height="198" rx="5" fill="var(--cor-superficie)" stroke="var(--cor-texto)" strokeWidth="2" />
        <svg x="56" y="56" width="248" height="152" viewBox="56 56 248 152">
          <rect x="56" y="56" width="248" height="152" fill="var(--cor-fundo)" />
          <g className="erro-ruido" fill="var(--cor-texto-suave)" fontSize="10">
            {RUIDO.map((linha, i) => (
              <text key={i} x="50" y={63.2 + i * 12}>
                {linha}
              </text>
            ))}
          </g>
          <rect className="erro-glitch" x="56" y="56" width="248" height="14" fill="var(--cor-destaque)" />
          <text className="erro-pisca" x="152" y="131" fontSize="44" fill="var(--cor-texto)">
            :(
          </text>
          <text x="180" y="169.5" textAnchor="middle" fontSize="11" letterSpacing="0.12em" fill="var(--cor-destaque)">
            {t('ascii.naoEncontrada.semSinal')}
          </text>
        </svg>
        <rect x="56.5" y="56.5" width="247" height="151" stroke="var(--cor-borda)" />
        <circle cx="300" cy="226" r="4" fill="var(--cor-status-erro)" />
        <rect x="166" y="240" width="28" height="30" fill="var(--cor-borda)" />
        <rect x="116" y="270" width="128" height="8" rx="2" fill="var(--cor-texto-suave)" />
        <g className="erro-cabo">
          <path d="M290 240C290 290 340 280 320 330" stroke="var(--cor-texto)" strokeWidth="3" strokeLinecap="round" />
          <rect x="310" y="326" width="20" height="24" rx="3" fill="var(--cor-texto)" />
          <path d="M314 350h3v10h-3zM323 350h3v10h-3z" fill="var(--cor-texto-suave)" />
        </g>
        <rect x="300.5" y="378.5" width="39" height="25" rx="2.5" fill="var(--cor-superficie)" stroke="var(--cor-borda)" />
        <path d="M313 387h3v8h-3zM324 387h3v8h-3z" fill="var(--cor-texto-suave)" />
        <g className="erro-faiscas" fill="var(--cor-destaque)">
          <text x="284" y="372.5" fontSize="14">*</text>
          <text x="342" y="368" fontSize="16">·</text>
          <text x="348" y="380.7" fontSize="10">*</text>
        </g>
        <text x="40" y="308.7" fontSize="10" letterSpacing="0.1em" fill="var(--cor-texto-suave)">
          {t('ascii.naoEncontrada.legenda')}
        </text>
      </svg>
      <BichoAscii qual="gato" />
    </div>
  )
}
