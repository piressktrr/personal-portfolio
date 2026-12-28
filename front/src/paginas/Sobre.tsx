import { useTranslation } from 'react-i18next'
import { useTituloPagina } from '@/hooks/useTituloPagina'
import { ComoComecei } from '@/secoes/sobre/ComoComecei'
import { EstudandoAgora } from '@/secoes/sobre/EstudandoAgora'
import { ForaDoTerminal } from '@/secoes/sobre/ForaDoTerminal'
import { Trajetoria } from '@/secoes/sobre/Trajetoria'

/** Página Sobre mim: a trajetória completa, mais pessoal que o resumo da página principal. */
export function Sobre() {
  const { t } = useTranslation()
  useTituloPagina(t('sobrePagina.titulo'))
  return (
    <>
      <Trajetoria />
      <ComoComecei />
      <EstudandoAgora />
      <ForaDoTerminal />
    </>
  )
}
