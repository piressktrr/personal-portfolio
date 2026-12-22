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
 * Nó do caminho do deploy: relative e fundo opaco, porque o trilho do CaminhoAnimado
 * passa atrás dele. O estado é só visual: para o leitor de tela vale a ordem da lista.
 */
export function NoDeploy({ chave, logo, estado = 'concluido' }: NoDeployProps) {
  const { t } = useTranslation()
  return (
    <div
      data-no-deploy
      data-estado={estado}
      className={cn(
        'relative flex flex-col items-center gap-2 border bg-superficie px-3 py-4 text-center',
        estado === 'ativo' ? 'brilho-no border-destaque' : 'border-borda',
      )}
    >
      {logo === 'voce' ? (
        <AppWindow aria-hidden className="size-6 text-texto" strokeWidth={1.75} />
      ) : (
        <Logo id={logo} className="size-6 text-texto" />
      )}
      <span className="t-mono-rotulo text-texto">{t(`inicio.infraestrutura.nos.${chave}`)}</span>
      <span aria-hidden className={cn('t-mono-micro', estado === 'ativo' ? 'text-destaque' : 'text-texto-suave')}>
        {t(`inicio.infraestrutura.estados.${estado}`)}
      </span>
    </div>
  )
}
