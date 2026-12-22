import { useTranslation } from 'react-i18next'
import { EXPERIENCIA, FORMACAO } from '@/dados/exemplos-inicio'
import { LinhaDoTempo } from './LinhaDoTempo'

/** 04 · Formação: faculdade, cursos e certificados. */
export function Formacao() {
  const { t } = useTranslation()
  return (
    <LinhaDoTempo
      itens={FORMACAO.map(({ chave, periodo }) => ({
        chave,
        periodo,
        tipo: t(`inicio.formacao.itens.${chave}.tipo`),
        titulo: t(`inicio.formacao.itens.${chave}.titulo`),
        instituicao: t(`inicio.formacao.itens.${chave}.instituicao`),
        texto: t(`inicio.formacao.itens.${chave}.texto`),
      }))}
    />
  )
}

/** 05 · Experiência: só projetos de extensão por enquanto. */
export function Experiencia() {
  const { t } = useTranslation()
  return (
    <LinhaDoTempo
      itens={EXPERIENCIA.map(({ chave, periodo }) => ({
        chave,
        periodo,
        tipo: t(`inicio.experiencia.itens.${chave}.tipo`),
        titulo: t(`inicio.experiencia.itens.${chave}.titulo`),
        instituicao: t(`inicio.experiencia.itens.${chave}.instituicao`),
        texto: t(`inicio.experiencia.itens.${chave}.texto`),
      }))}
    />
  )
}
