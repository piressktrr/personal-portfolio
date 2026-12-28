import { useTranslation } from 'react-i18next'
import { LogoAscii } from '@/ascii/LogoAscii'
import { Assinatura } from '@/componentes/marca/Assinatura'
import { LinkTexto } from '@/componentes/ui/LinkTexto'
import { NotaSincronizacao } from '@/componentes/ui/NotaSincronizacao'
import { site } from '@/dados/site'

/**
 * Rodapé (DESIGN.md, seção 7): assinatura + nota de sincronização semanal, links
 * e o logo PP em ASCII no canto direito (embaixo dos links no celular).
 */
export function Rodape() {
  const { t } = useTranslation()
  return (
    <footer className="border-t border-borda bg-fundo px-5 py-12 md:px-10 lg:px-16">
      <div className="mx-auto flex max-w-(--layout-conteudo) flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-4">
          <Assinatura />
          <NotaSincronizacao />
        </div>
        <nav aria-label={t('rodape.rotuloLinks')}>
          <ul className="flex flex-wrap gap-x-8 gap-y-4">
            <li>
              <LinkTexto para={site.contatos.github} externo>
                {site.contatos.githubRotulo}
              </LinkTexto>
            </li>
            <li>
              <LinkTexto para={site.contatos.linkedin} externo>
                {t('rodape.linkedin')}
              </LinkTexto>
            </li>
            <li>
              <LinkTexto para={`mailto:${site.contatos.email}`} externo>
                {t('rodape.email')}
              </LinkTexto>
            </li>
          </ul>
        </nav>
        <div data-slot="logo-ascii" className="self-start lg:self-end">
          <LogoAscii />
        </div>
      </div>
    </footer>
  )
}
