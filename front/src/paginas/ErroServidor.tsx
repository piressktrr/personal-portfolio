import { RefreshCw } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { isRouteErrorResponse, useRouteError, useSearchParams } from 'react-router'
import { IlustracaoErro50X } from '@/ascii/IlustracaoErro50X'
import { TelaErro } from '@/ascii/TelaErro'
import { Botao } from '@/componentes/ui/Botao'
import { LinkTexto } from '@/componentes/ui/LinkTexto'
import { useTituloPagina } from '@/hooks/useTituloPagina'

const CODIGOS = [500, 502, 503, 504]
const CODIGO_PADRAO = 503

/** Código vindo da resposta da rota ou de /erro?codigo=502; fora da lista, 503. */
function useCodigo(): number {
  const erro = useRouteError()
  const [busca] = useSearchParams()
  const codigo = isRouteErrorResponse(erro) ? erro.status : Number(busca.get('codigo'))
  return CODIGOS.includes(codigo) ? codigo : CODIGO_PADRAO
}

/** Tela 50X: servidor ou API sem resposta (deploy, VM reiniciando) e erro inesperado de página. */
export function ErroServidor() {
  const { t, i18n } = useTranslation()
  const codigo = useCodigo()
  useTituloPagina(`${codigo} ${t('erros.servidor.titulo')}`)
  const [momento] = useState(() => new Date())
  const data = new Intl.DateTimeFormat(i18n.resolvedLanguage === 'en' ? 'en' : 'pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(momento)

  return (
    <TelaErro
      ilustracao={<IlustracaoErro50X codigo={codigo} />}
      terminal={[
        { texto: `[${codigo}.00] Kernel panic - not syncing: ${t('ascii.servidor.terminalPanico')}`, erro: true },
        { texto: `[${codigo}.01] ${t('ascii.servidor.terminalCachorro')}` },
        { texto: `[${codigo}.02] ---[ end Kernel panic ]---` },
      ]}
      codigo={String(codigo)}
      titulo={t('erros.servidor.titulo')}
      texto={t('erros.servidor.texto')}
    >
      <div className="flex flex-wrap items-center gap-x-6 gap-y-5">
        <Botao onClick={() => window.location.reload()}>
          {t('erros.servidor.tentarDeNovo')}
          <RefreshCw aria-hidden />
        </Botao>
        <LinkTexto para="/">{t('erros.voltarInicio')}</LinkTexto>
      </div>
      <p className="t-mono-micro text-texto-suave">{t('ascii.servidor.codigoDoErro', { codigo, data })}</p>
    </TelaErro>
  )
}
