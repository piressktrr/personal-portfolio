/**
 * Chaves e leitura segura do localStorage.
 * `pp:contexto` também é lida por public/tema-inicial.js: se mudar aqui, mude lá.
 */
export const CHAVE_CONTEXTO = 'pp:contexto'
export const CHAVE_SOM = 'pp:som'
export const CHAVE_IDIOMA = 'pp:idioma'

export function ler(chave: string): string | null {
  try {
    return localStorage.getItem(chave)
  } catch {
    return null
  }
}

export function gravar(chave: string, valor: string) {
  try {
    localStorage.setItem(chave, valor)
  } catch {
    // Sem localStorage (modo privado restrito): a escolha vale só nesta visita.
  }
}
