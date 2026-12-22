import { NOS_DEPLOY, type EstadoNo } from '@/dados/exemplos-inicio'
import { NoDeploy } from './NoDeploy'

/** Estado da versão parada: tudo concluído (a versão animada passa os estados por aqui). */
export const ESTADOS_PARADOS: EstadoNo[] = NOS_DEPLOY.map(() => 'concluido')

/**
 * Lista dos 7 nós. A frente "movimento" embrulha com CaminhoAnimado: {(estados) => renderizarNos(estados)}.
 * Linha a partir de 1200px, coluna abaixo.
 */
export function renderizarNos(estados: EstadoNo[] = ESTADOS_PARADOS, rotulo?: string) {
  return (
    <ol aria-label={rotulo} className="grid gap-4 lg:grid-cols-7 lg:gap-5">
      {NOS_DEPLOY.map((no, i) => (
        <li key={no.chave}>
          <NoDeploy chave={no.chave} logo={no.logo} estado={estados[i] ?? 'concluido'} />
        </li>
      ))}
    </ol>
  )
}
