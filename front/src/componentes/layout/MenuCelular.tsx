import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import { useRef, type RefObject } from 'react'
import { useTranslation } from 'react-i18next'
import { BotaoIcone } from '@/componentes/ui/BotaoIcone'
import { Assinatura } from '@/componentes/marca/Assinatura'
import { SECOES, numeroSecao, type IdSecao } from '@/dados/navegacao'
import { site } from '@/dados/site'
import { focarDestino } from '@/lib/foco'
import { BotaoSom } from './BotaoSom'
import { BotaoTema } from './BotaoTema'
import { ItemMenu } from './ItemMenu'
import { LinkComplemento } from './LinkComplemento'
import { SeletorIdioma } from './SeletorIdioma'

interface MenuCelularProps {
  aberto: boolean
  aoMudar: (aberto: boolean) => void
  ativa: IdSecao | null
  /** Botão que abriu o menu: recebe o foco de volta. */
  botao: RefObject<HTMLButtonElement | null>
}

/**
 * Menu aberto do celular, em tela cheia. O Radix Dialog prende o foco, fecha com Esc
 * e devolve o foco ao botão que abriu ou, se a pessoa escolheu um item, leva para o destino.
 */
export function MenuCelular({ aberto, aoMudar, ativa, botao }: MenuCelularProps) {
  const { t } = useTranslation()
  const escolheu = useRef(false)

  function escolher() {
    escolheu.current = true
    aoMudar(false)
  }

  function devolverFoco(evento: Event) {
    evento.preventDefault()
    if (escolheu.current) focarDestino()
    else botao.current?.focus()
    escolheu.current = false
  }

  return (
    <Dialog.Root open={aberto} onOpenChange={aoMudar}>
      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          onCloseAutoFocus={devolverFoco}
          className="menu-animado fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-fundo px-5 pb-6 md:px-10 lg:hidden"
        >
          <Dialog.Title className="sr-only">{t('menu.rotuloPrincipal')}</Dialog.Title>
          <div className="flex h-[74px] shrink-0 items-center justify-between">
            <Assinatura />
            <Dialog.Close asChild>
              <BotaoIcone aria-label={t('menu.fechar')}>
                <X aria-hidden />
              </BotaoIcone>
            </Dialog.Close>
          </div>

          <nav aria-label={t('menu.rotuloComplementos')} className="flex gap-6 border border-borda px-4 py-3">
            <LinkComplemento para="/sobre" texto={t('menu.trajetoria')} aoClicar={escolher} />
            <LinkComplemento para="/blog" texto={t('menu.blog')} aoClicar={escolher} />
          </nav>

          <p aria-hidden className="t-mono-micro mt-4 text-center text-texto-suave">
            {t('menu.portfolio')}
          </p>
          <nav aria-label={t('menu.rotuloPrincipal')} className="mt-2 flex-1">
            <ul>
              {SECOES.map((id) => (
                <li key={id}>
                  <ItemMenu
                    tamanho="grande"
                    numero={numeroSecao(id)}
                    texto={t(`secoes.${id}.menu`)}
                    para={`/#${id}`}
                    ativo={ativa === id}
                    aoClicar={escolher}
                  />
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-6 flex items-center justify-between gap-3">
            <SeletorIdioma />
            <BotaoTema />
            <BotaoSom />
          </div>
          <p className="t-mono-micro mt-4 text-center text-texto-suave">{site.dominio}</p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
