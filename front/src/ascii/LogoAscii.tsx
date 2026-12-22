import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { BotaoPausa } from '@/componentes/ui/BotaoPausa'
import { cn } from '@/lib/cn'
import { useMovimentoReduzido, useNaTela } from '@/movimento'
import { LOGO_ASCII } from './artes/logo'
import './ascii.css'

/**
 * Logo PP em ASCII do rodapé: escreve, acende linha por linha, apaga e recomeça, sem parar.
 * Pausada, fora da tela ou com movimento reduzido, fica inteira e parada. A arte é decorativa.
 */
export function LogoAscii({ className }: { className?: string }) {
  const { t } = useTranslation()
  const { ref, naTela } = useNaTela<HTMLPreElement>()
  const reduzido = useMovimentoReduzido()
  const [pausado, setPausado] = useState(false)

  return (
    <div className={cn('flex items-end gap-4', className)}>
      <pre ref={ref} aria-hidden="true" data-rodando={naTela && !pausado} className="logo-ascii">
        {LOGO_ASCII.map((trechos, linha) => (
          <span key={linha} style={{ animationDelay: `${linha * 80}ms` }}>
            {trechos.map(([marca, texto], i) => (
              <span key={i} className={marca === 1 ? 'text-marca-1' : 'text-marca-2'}>
                {texto}
              </span>
            ))}
          </span>
        ))}
      </pre>
      {!reduzido && <BotaoPausa nome={t('rodape.animacaoLogo')} pausado={pausado} aoMudar={setPausado} />}
    </div>
  )
}
