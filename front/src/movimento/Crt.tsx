import { useMatch } from 'react-router'

/**
 * Linhas finas de monitor antigo por cima do site, paradas. Não aparecem no post aberto.
 * O CSS esconde no tema claro e com "mais contraste" ligado no sistema.
 */
export function Crt() {
  const postAberto = useMatch('/blog/:slug')
  return postAberto ? null : <div aria-hidden className="crt" />
}
