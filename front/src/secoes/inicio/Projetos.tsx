import { PROJETOS } from '@/dados/exemplos-inicio'
import { CardProjeto } from './CardProjeto'
import { NotaSincronizacao } from './NotaSincronizacao'

/** 03 · Projetos: cards na ordem de destaque e a nota de sincronização semanal. */
export function Projetos() {
  return (
    <div className="flex flex-col gap-8">
      <ul className="flex flex-col gap-8 md:gap-10">
        {PROJETOS.map((projeto) => (
          <li key={projeto.id}>
            <CardProjeto projeto={projeto} />
          </li>
        ))}
      </ul>
      <NotaSincronizacao />
    </div>
  )
}
