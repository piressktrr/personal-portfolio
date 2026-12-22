import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Secao } from '@/componentes/layout/Secao'
import { estilosBotao } from '@/componentes/ui/estilos-botao'

/** 404. A ilustração animada (gato que puxou o cabo) entra na frente de ASCII. */
export function NaoEncontrada() {
  const { t } = useTranslation()
  return (
    <Secao className="border-t-0">
      <div data-slot="ilustracao-erro" />
      <div className="flex flex-col gap-6">
        <p className="t-display-xl text-destaque">{t('erros.naoEncontrada.codigo')}</p>
        <h1 className="t-serif-destaque text-texto">{t('erros.naoEncontrada.titulo')}</h1>
        <p className="t-corpo-l max-w-(--layout-texto) text-texto-suave">{t('erros.naoEncontrada.texto')}</p>
        <div>
          <Link to="/" className={estilosBotao({ estilo: 'primario' })}>
            {t('erros.voltarInicio')}
          </Link>
        </div>
      </div>
    </Secao>
  )
}
