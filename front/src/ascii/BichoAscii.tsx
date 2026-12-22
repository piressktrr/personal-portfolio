import { BICHOS, type Bicho } from './artes/bichos'
import './ascii.css'

/** Gato (404) ou cachorro (50X). Pisca duas vezes e para em 4,8 s. Decorativo. */
export function BichoAscii({ qual }: { qual: Bicho }) {
  const [parado, piscando] = BICHOS[qual]
  return (
    <div aria-hidden="true" className={`bicho-ascii bicho-ascii-${qual}`}>
      <pre>{parado}</pre>
      <pre>{piscando}</pre>
    </div>
  )
}
