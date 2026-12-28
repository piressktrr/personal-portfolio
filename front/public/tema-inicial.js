// Aplica o tema claro/escuro salvo antes da página pintar, para não piscar escuro.
// Fica num arquivo próprio porque a CSP do Nginx bloqueia script embutido.
// Precisa usar a mesma chave de src/preferencias/armazenamento.ts.
try {
  var contexto = localStorage.getItem('pp:contexto')
  if (contexto === 'claro' || contexto === 'escuro') {
    document.documentElement.setAttribute('data-contexto', contexto)
  }
} catch {
  // Sem acesso ao localStorage: fica no escuro, que é o padrão.
}
