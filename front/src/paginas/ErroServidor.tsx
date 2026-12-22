import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Secao } from '@/componentes/layout/Secao'
import { Botao } from '@/componentes/ui/Botao'
import { estilosBotao } from '@/componentes/ui/estilos-botao'

/**
 * Tela 50X: servidor ou API sem resposta (deploy, VM reiniciando) e erro inesperado de página.
 * A ilustração (cachorro ao lado do rack) entra na frente de ASCII.
 */
export function ErroServidor() {
  const { t } = useTranslation()
  return (
    <Secao className="border-t-0">
      <div data-slot="ilustracao-erro" />
      <div className="flex flex-col gap-6">
        <p className="t-display-xl text-destaque">{t('erros.servidor.codigo')}</p>
        <h1 className="t-serif-destaque text-texto">{t('erros.servidor.titulo')}</h1>
        <p className="t-corpo-l max-w-(--layout-texto) text-texto-suave">{t('erros.servidor.texto')}</p>
        <div className="flex flex-wrap gap-4">
          <Botao onClick={() => window.location.reload()}>{t('erros.servidor.tentarDeNovo')}</Botao>
          <Link to="/" className={estilosBotao({ estilo: 'secundario' })}>
            {t('erros.voltarInicio')}
          </Link>
        </div>
      </div>
    </Secao>
  )
}
