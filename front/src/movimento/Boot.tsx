import { useCallback, useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Botao } from '@/componentes/ui/Botao'
import { cn } from '@/lib/cn'
import { decidirBoot, terminarBoot } from './estado-boot'

const PRIMEIRA_LINHA = 200
const ENTRE_LINHAS = 1050
const INICIO_SAIDA = 4760
const SAIDA = 240

const LINHAS = ['monitor', 'stack', 'secoes', 'pronto'] as const

/**
 * Abertura em estilo terminal (DESIGN.md, seção 5): 4 linhas em 5 s, uma vez por sessão,
 * só na página principal. Fica por cima do site, que já está montado embaixo.
 */
export function Boot() {
  const { t } = useTranslation()
  const [aberto, setAberto] = useState(decidirBoot)
  const [visiveis, setVisiveis] = useState(0)
  const [saindo, setSaindo] = useState(false)
  const pular = useRef<HTMLButtonElement>(null)

  const sair = useCallback(() => setSaindo(true), [])

  useEffect(() => {
    if (!aberto) return
    const relogios = LINHAS.map((_, i) => setTimeout(() => setVisiveis(i + 1), PRIMEIRA_LINHA + i * ENTRE_LINHAS))
    relogios.push(setTimeout(sair, INICIO_SAIDA))
    return () => relogios.forEach(clearTimeout)
  }, [aberto, sair])

  useEffect(() => {
    if (!saindo) return
    const relogio = setTimeout(() => {
      terminarBoot()
      setAberto(false)
    }, SAIDA)
    return () => clearTimeout(relogio)
  }, [saindo])

  useEffect(() => {
    if (!aberto) return
    const aoTeclar = (e: KeyboardEvent) => {
      if (['Shift', 'Control', 'Alt', 'Meta'].includes(e.key) || e.ctrlKey || e.metaKey || e.altKey) return
      if (e.key === 'Tab') {
        // O resto da página está coberto: o único destino possível é o "Pular".
        e.preventDefault()
        pular.current?.focus()
        return
      }
      if (e.target === pular.current) return
      e.preventDefault()
      sair()
    }
    window.addEventListener('keydown', aoTeclar)
    window.addEventListener('wheel', sair, { passive: true })
    window.addEventListener('touchmove', sair, { passive: true })
    return () => {
      window.removeEventListener('keydown', aoTeclar)
      window.removeEventListener('wheel', sair)
      window.removeEventListener('touchmove', sair)
    }
  }, [aberto, sair])

  if (!aberto) return null

  return (
    <div className={cn('boot', saindo && 'boot-saindo')} onClick={sair}>
      <div aria-hidden>
        {LINHAS.map((linha, i) => (
          <p key={linha} className={cn('boot-linha', i < visiveis && 'boot-linha-visivel')}>
            <span>{t(`movimento.boot.${linha}`)}</span>
            {linha !== 'pronto' && (
              <>
                <span className="boot-pontos" />
                <span className="boot-ok">ok</span>
              </>
            )}
          </p>
        ))}
      </div>
      <Botao ref={pular} estilo="secundario" className="boot-pular" onClick={sair}>
        {t('movimento.boot.pular')}
      </Botao>
    </div>
  )
}
