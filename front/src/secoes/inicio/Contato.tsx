import { ArrowUpRight, Mail } from 'lucide-react'
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Logo } from '@/componentes/logos/Logo'
import { site } from '@/dados/site'
import { TextoDecodificado, useDecodificar } from '@/movimento'
import { LinkCurriculo } from './LinkCurriculo'

interface LinhaContatoProps {
  icone: ReactNode
  rotulo: string
  href: string
  valor: string
  externo: boolean
}

function LinhaContato({ icone, rotulo, href, valor, externo }: LinhaContatoProps) {
  const { t } = useTranslation()
  const { eventos, controle } = useDecodificar()
  return (
    <a
      href={href}
      {...(externo && { target: '_blank', rel: 'noopener noreferrer' })}
      className="group flex min-h-14 flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3 text-texto"
      {...eventos}
    >
      <span className="flex items-center gap-3">
        <span aria-hidden className="contents">
          {icone}
        </span>
        <span className="t-titulo-m underline-offset-4 group-hover:text-destaque group-hover:underline">
          <TextoDecodificado texto={rotulo} controle={controle} />
        </span>
      </span>{' '}
      <span className="t-mono-micro flex min-w-0 items-center gap-3 break-all text-texto-suave group-hover:text-texto">
        {valor}
        <ArrowUpRight aria-hidden className="size-4 shrink-0 text-texto" />
        {externo && <span className="sr-only">{t('geral.abreEmNovaAba')}</span>}
      </span>
    </a>
  )
}

/** 09 · Contato: disponibilidade, links diretos (sem formulário, RN-09) e o currículo. */
export function Contato() {
  const { t } = useTranslation()
  const linhas: (Omit<LinhaContatoProps, 'rotulo'> & { chave: 'email' | 'linkedin' | 'github' })[] = [
    {
      chave: 'email',
      icone: <Mail className="size-5" />,
      href: `mailto:${site.contatos.email}`,
      valor: site.contatos.email,
      externo: false,
    },
    {
      chave: 'linkedin',
      icone: <Logo id="linkedin" className="size-5" />,
      href: site.contatos.linkedin,
      valor: site.contatos.linkedin.replace(/^https:\/\/www\./, '').replace(/\/$/, ''),
      externo: true,
    },
    {
      chave: 'github',
      icone: <Logo id="github" className="size-5" />,
      href: site.contatos.github,
      valor: site.contatos.githubRotulo,
      externo: true,
    },
  ]

  return (
    <div className="flex max-w-[640px] flex-col gap-8">
      <p className="t-mono-micro flex items-center gap-2 text-texto">
        <span aria-hidden className="size-2 rounded-full bg-status-concluido" />
        {t('inicio.contato.disponibilidade')}
      </p>
      <ul className="flex flex-col">
        {linhas.map(({ chave, ...linha }) => (
          <li key={chave} className="border-b border-borda">
            <LinhaContato {...linha} rotulo={t(`inicio.contato.${chave}`)} />
          </li>
        ))}
      </ul>
      <LinkCurriculo className="self-start">{t('inicio.contato.curriculo')}</LinkCurriculo>
    </div>
  )
}
