/** Foca a seção da âncora ou o título da página, sem rolar. Serve para o leitor de tela anunciar o destino. */
export function focarDestino() {
  const { hash } = window.location
  const alvo = hash
    ? document.getElementById(decodeURIComponent(hash.slice(1)))
    : document.querySelector<HTMLElement>('main h1')
  if (!alvo) return
  if (!alvo.hasAttribute('tabindex')) alvo.tabIndex = -1
  alvo.focus({ preventScroll: true })
}
