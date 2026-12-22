import { BrickWall, KeyRound, Lock, ShieldBan } from 'lucide-react'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { LIGHTHOUSE, NOS_DEPLOY } from '@/dados/exemplos-inicio'
import { CaminhoAnimado } from '@/movimento'
import { renderizarNos } from './nos-deploy'

const SELOS: { chave: 'firewall' | 'ssh' | 'fail2ban' | 'https'; icone: ReactNode }[] = [
  { chave: 'firewall', icone: <BrickWall /> },
  { chave: 'ssh', icone: <KeyRound /> },
  { chave: 'fail2ban', icone: <ShieldBan /> },
  { chave: 'https', icone: <Lock /> },
]

/** 08 · Infraestrutura do Portfólio: caminho do deploy, selos de segurança e notas do Lighthouse. */
export function Infraestrutura() {
  const { t } = useTranslation()
  return (
    <div className="flex flex-col gap-8">
      <CaminhoAnimado quantidade={NOS_DEPLOY.length}>
        {(estados) => renderizarNos(estados, t('inicio.infraestrutura.rotuloCaminho'))}
      </CaminhoAnimado>

      <ul aria-label={t('inicio.infraestrutura.rotuloSeguranca')} className="flex flex-col gap-3 md:flex-row md:flex-wrap">
        {SELOS.map((selo) => (
          <li
            key={selo.chave}
            className="t-mono-rotulo flex items-center gap-2 border border-borda bg-superficie px-3 py-2 text-texto [&_svg]:size-4 [&_svg]:text-destaque"
          >
            <span aria-hidden className="contents">
              {selo.icone}
            </span>
            {t(`inicio.infraestrutura.seguranca.${selo.chave}`)}
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-6 border border-borda bg-superficie p-5 max-md:items-center md:flex-row md:items-start md:gap-10 md:self-start md:p-6">
        <dl aria-label={t('inicio.infraestrutura.lighthouse.titulo')} className="grid grid-cols-2 gap-x-10 gap-y-6 sm:grid-cols-4 sm:gap-6">
          {LIGHTHOUSE.map((item) => (
            <div key={item.chave} className="flex flex-col-reverse items-center gap-2">
              <dt className="t-mono-micro text-texto-suave">{t(`inicio.infraestrutura.lighthouse.${item.chave}`)}</dt>
              <dd className="t-titulo-m flex size-14 items-center justify-center rounded-full border-[3px] border-status-concluido text-texto">
                {item.nota}
              </dd>
            </div>
          ))}
        </dl>
        <p className="t-mono-micro text-destaque">{t('inicio.infraestrutura.lighthouse.nota')}</p>
      </div>
    </div>
  )
}
