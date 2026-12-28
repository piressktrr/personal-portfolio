import { useTranslation } from 'react-i18next'
import { Logo } from '@/componentes/logos/Logo'
import { STACK } from '@/dados/exemplos-inicio'

const PROMPT = 'pedro@pires:~$'

/** 02 · Stack: terminal com `ls ~/stack/<pasta>` e as ferramentas como arquivos com o logo oficial. */
export function Stack() {
  const { t } = useTranslation()
  const contagem = { pastas: STACK.length, ferramentas: STACK.reduce((total, p) => total + p.itens.length, 0) }

  return (
    <div
      role="group"
      aria-label={t('inicio.stack.rotuloTerminal', contagem)}
      className="border border-borda bg-superficie"
    >
      <div aria-hidden className="flex items-center justify-between gap-4 border-b border-borda px-4 py-2.5">
        <span className="t-mono-micro text-texto-suave">{t('inicio.stack.janela')}</span>
        <span className="t-mono-micro text-texto-suave max-md:hidden">{t('inicio.stack.resumo', contagem)}</span>
      </div>
      <div className="flex flex-col gap-6 p-4 md:p-6">
        {STACK.map(({ pasta, itens }) => (
          <div key={pasta} className="flex flex-col gap-3">
            <p className="t-mono-codigo text-texto">
              <span aria-hidden className="text-destaque">
                {PROMPT}
              </span>{' '}
              ls ~/stack/{pasta}
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {itens.map((item) => (
                <li key={item.nome} className="t-mono-codigo flex items-center gap-2 text-texto">
                  <Logo id={item.logo} className="size-4" />
                  {item.nome}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p aria-hidden className="t-mono-codigo flex items-center gap-3 text-destaque">
          {PROMPT}
          <span data-slot="cursor-terminal" className="cursor-terminal inline-block h-4 w-2.5 bg-destaque" />
        </p>
      </div>
    </div>
  )
}
