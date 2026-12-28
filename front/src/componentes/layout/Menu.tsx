import { Menu as IconeMenu } from 'lucide-react'
import { lazy, Suspense, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { BotaoIcone } from '@/componentes/ui/BotaoIcone'
import { Assinatura } from '@/componentes/marca/Assinatura'
import { SECOES, numeroSecao } from '@/dados/navegacao'
import { useSecaoAtiva } from '@/hooks/useSecaoAtiva'
import { BotaoSom } from './BotaoSom'
import { BotaoTema } from './BotaoTema'
import { ItemMenu } from './ItemMenu'
import { LinkComplemento } from './LinkComplemento'
import { SeletorIdioma } from './SeletorIdioma'

/** Só é baixado no primeiro toque no botão do menu. */
const MenuCelular = lazy(() => import('./MenuCelular').then((m) => ({ default: m.MenuCelular })))

/**
 * Menu fixo (DESIGN.md, seção 7). Desktop (≥1200px): faixa de cima com assinatura,
 * complementos, idioma, tema e som; faixa principal com o portfólio 01–09 centralizado.
 * Abaixo de 1200px: barra com assinatura e botão que abre o menu em tela cheia.
 */
export function Menu() {
  const { t } = useTranslation()
  const ativa = useSecaoAtiva(SECOES)
  const [aberto, setAberto] = useState(false)
  // Depois de aberto uma vez, continua montado para a animação de fechar.
  const [jaAbriu, setJaAbriu] = useState(false)
  const botao = useRef<HTMLButtonElement>(null)

  function abrir() {
    setJaAbriu(true)
    setAberto(true)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-fundo">
      {/* Desktop */}
      <div className="hidden lg:block">
        <div className="flex items-center justify-between border-b border-borda px-16 py-3">
          <Assinatura comLink />
          <div className="flex items-center gap-8">
            <nav aria-label={t('menu.rotuloComplementos')} className="flex items-center gap-6">
              <span aria-hidden className="t-mono-micro text-texto-suave">
                {t('menu.rotuloComplementos')}
              </span>
              <LinkComplemento para="/sobre" texto={t('menu.trajetoria')} />
              <LinkComplemento para="/blog" texto={t('menu.blog')} />
            </nav>
            <div className="flex items-center gap-3">
              <SeletorIdioma />
              <BotaoTema />
              <BotaoSom />
            </div>
          </div>
        </div>
        <nav aria-label={t('menu.rotuloPrincipal')} className="border-b border-borda">
          <ul className="flex items-center justify-center gap-6 py-3">
            {SECOES.map((id) => (
              <li key={id}>
                <ItemMenu
                  numero={numeroSecao(id)}
                  texto={t(`secoes.${id}.menu`)}
                  para={`/#${id}`}
                  ativo={ativa === id}
                />
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Celular e tablet */}
      <div className="flex h-[74px] items-center justify-between border-b border-borda px-5 md:px-10 lg:hidden">
        <Assinatura comLink />
        <BotaoIcone
          ref={botao}
          aria-label={t('menu.abrir')}
          aria-haspopup="dialog"
          aria-expanded={aberto}
          onClick={abrir}
        >
          <IconeMenu aria-hidden />
        </BotaoIcone>
      </div>
      {jaAbriu && (
        <Suspense>
          <MenuCelular aberto={aberto} aoMudar={setAberto} ativa={ativa} botao={botao} />
        </Suspense>
      )}
    </header>
  )
}
