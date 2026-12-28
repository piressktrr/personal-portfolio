import * as Dialog from '@radix-ui/react-dialog'
import { Image, X } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { BotaoIcone } from '@/componentes/ui/BotaoIcone'
import type { MidiaPost } from '@/dados/exemplos'
import { cn } from '@/lib/cn'

interface GradeMidiaProps {
  /** De 1 a 4 (RN-06). */
  itens: MidiaPost[]
  legenda: string
}

/** Proporção de cada item no desktop. Com 3, a primeira ocupa a largura toda. */
function formato(total: number, indice: number): string {
  if (total === 1) return 'md:col-span-2 md:aspect-[720/405]'
  if (total === 3) return indice === 0 ? 'md:col-span-2 md:aspect-[720/320]' : 'md:aspect-[356/200]'
  return 'md:aspect-[356/240]'
}

function Conteudo({ midia, inteira = false }: { midia: MidiaPost; inteira?: boolean }) {
  const { t } = useTranslation()
  if (midia.src) {
    return (
      <img
        src={midia.src}
        alt={midia.alt}
        loading="lazy"
        decoding="async"
        className={inteira ? 'max-h-full max-w-full object-contain' : 'size-full object-cover'}
      />
    )
  }
  return (
    <span className="t-mono-micro flex size-full flex-col items-center justify-center gap-2 text-texto-suave">
      <Image aria-hidden className="size-6" />
      {t(`blogPagina.${midia.tipo}`)}
    </span>
  )
}

/** Imagens e GIFs do post. Clicar amplia num diálogo que fecha com Esc, no X ou clicando fora. */
export function GradeMidia({ itens, legenda }: GradeMidiaProps) {
  const { t } = useTranslation()
  return (
    <figure className="flex flex-col gap-2">
      <div className="grid gap-2 md:grid-cols-2">
        {itens.map((midia, i) => (
          <Dialog.Root key={midia.src ?? i}>
            <Dialog.Trigger
              aria-label={t('blogPagina.ampliarRotulo', { alt: midia.alt })}
              className={cn(
                'aspect-[356/240] cursor-zoom-in border border-borda bg-superficie',
                'transition-colors duration-(--movimento-rapido) hover:border-texto',
                formato(itens.length, i),
              )}
            >
              <Conteudo midia={midia} />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-[80] bg-fundo/90" />
              <Dialog.Content
                aria-describedby={undefined}
                className="fixed inset-4 z-[80] m-auto flex max-h-[900px] max-w-(--layout-conteudo) flex-col gap-4 border border-borda bg-superficie p-4 md:inset-10"
              >
                <div className="flex shrink-0 items-center justify-between gap-4">
                  <Dialog.Title lang="pt-BR" className="t-mono-rotulo text-texto-suave">
                    {midia.alt}
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <BotaoIcone aria-label={t('blogPagina.fecharMidia')}>
                      <X aria-hidden />
                    </BotaoIcone>
                  </Dialog.Close>
                </div>
                <div className="flex min-h-0 flex-1 items-center justify-center">
                  <Conteudo midia={midia} inteira />
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        ))}
      </div>
      <figcaption className="t-mono-micro text-texto-suave">
        <span lang="pt-BR">{legenda}</span> · {t('blogPagina.ampliar')}
      </figcaption>
    </figure>
  )
}
