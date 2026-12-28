import { ArrowRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link, useLocation } from 'react-router'
import { IlustracaoErro404 } from '@/ascii/IlustracaoErro404'
import { TelaErro } from '@/ascii/TelaErro'
import { LinkTexto } from '@/componentes/ui/LinkTexto'
import { estilosBotao } from '@/componentes/ui/estilos-botao'
import { site } from '@/dados/site'
import { useTituloPagina } from '@/hooks/useTituloPagina'

const MAX_CAMINHO = 24

/** 404: o computador de quem visita perdeu o sinal, porque o gato puxou o cabo. */
export function NaoEncontrada() {
  const { t } = useTranslation()
  const { pathname } = useLocation()
  useTituloPagina(`${t('erros.naoEncontrada.codigo')} ${t('erros.naoEncontrada.titulo')}`)
  const caminho = pathname.length > MAX_CAMINHO ? `${pathname.slice(0, MAX_CAMINHO - 1)}…` : pathname

  return (
    <TelaErro
      ilustracao={<IlustracaoErro404 />}
      terminal={[
        { texto: `$ curl -f ${site.dominio}${caminho}` },
        { texto: 'curl: (22) The requested URL returned error: 404', erro: true },
        { texto: t('ascii.naoEncontrada.terminal') },
      ]}
      codigo={t('erros.naoEncontrada.codigo')}
      titulo={t('erros.naoEncontrada.titulo')}
      texto={t('erros.naoEncontrada.texto')}
    >
      <div className="flex flex-wrap items-center gap-x-6 gap-y-5">
        <Link to="/" className={estilosBotao({ estilo: 'primario' })}>
          {t('erros.voltarInicio')}
          <ArrowRight aria-hidden />
        </Link>
        <LinkTexto para="/blog">{t('ascii.naoEncontrada.irParaBlog')}</LinkTexto>
      </div>
    </TelaErro>
  )
}
