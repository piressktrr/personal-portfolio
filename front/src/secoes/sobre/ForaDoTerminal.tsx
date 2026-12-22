import { BookOpen, Download, Gamepad2, Music } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Secao } from '@/componentes/layout/Secao'
import { LinkTexto } from '@/componentes/ui/LinkTexto'
import { estilosBotao } from '@/componentes/ui/estilos-botao'
import { CURRICULO } from '@/dados/site'
import { CabecalhoSobre } from './CabecalhoSobre'
import { CartaoSobre } from './CartaoSobre'

const GOSTOS = [
  { id: 'musica', Icone: Music },
  { id: 'jogos', Icone: Gamepad2 },
  { id: 'livros', Icone: BookOpen },
] as const

export function ForaDoTerminal() {
  const { t, i18n } = useTranslation()
  const curriculo = i18n.resolvedLanguage === 'en' ? CURRICULO.en : CURRICULO.pt
  return (
    <Secao rotuloId="titulo-foraDoTerminal">
      <CabecalhoSobre
        id="titulo-foraDoTerminal"
        titulo={t('sobre.foraDoTerminal.titulo')}
        destaque={t('sobre.foraDoTerminal.destaque')}
      />
      <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
        {GOSTOS.map(({ id, Icone }, i) => (
          <CartaoSobre
            key={id}
            ordem={i}
            topo={<Icone aria-hidden className="size-6 text-destaque" />}
            titulo={t(`sobrePagina.gostos.${id}.titulo`)}
            texto={t(`sobrePagina.gostos.${id}.texto`)}
          />
        ))}
      </ul>
      <div className="flex flex-col items-start gap-4 md:flex-row md:items-center">
        <a href={curriculo} download className={estilosBotao({ estilo: 'primario' })}>
          {t('sobrePagina.baixarCurriculo')}
          <Download aria-hidden />
        </a>
        <LinkTexto para="/">{t('erros.voltarInicio')}</LinkTexto>
      </div>
    </Secao>
  )
}
