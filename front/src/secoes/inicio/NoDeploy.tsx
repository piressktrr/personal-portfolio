import { AppWindow } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Logo } from '@/componentes/logos/Logo'
import { NOS_DEPLOY, type ChaveNo, type EstadoNo } from '@/dados/exemplos-inicio'
import { cn } from '@/lib/cn'

interface NoDeployProps {
  chave: ChaveNo
  logo: (typeof NOS_DEPLOY)[number]['logo']
  estado?: EstadoNo
}

/**
 * Nó do caminho do deploy. Combinado com a frente "movimento": data-no-deploy,
 * relative e fundo opaco, sem traço de ligação (o trilho animado fica atrás dos nós).
 */
export function NoDeploy({ chave, logo, estado = 'concluido' }: NoDeployProps) {
  const { t } = useTranslation()
  return (
    <div
      data-no-deploy
      data-estado={estado}
      className={cn(
        'relative flex flex-col items-center gap-2 border bg-superficie px-3 py-4 text-center',
        estado === 'ativo' ? 'border-destaque shadow-[0_0_24px_-6px_var(--cor-destaque)]' : 'border-borda',
      )}
    >
      {logo === 'voce' ? (
        <AppWindow aria-hidden className="size-6 text-texto" strokeWidth={1.75} />
      ) : (
        <Logo id={logo} className="size-6 text-texto" />
      )}
      <span className="t-mono-rotulo text-texto">{t(`inicio.infraestrutura.nos.${chave}`)}</span>
      <span className={cn('t-mono-micro', estado === 'ativo' ? 'text-destaque' : 'text-texto-suave')}>
        {t(`inicio.infraestrutura.estados.${estado}`)}
      </span>
    </div>
  )
}
