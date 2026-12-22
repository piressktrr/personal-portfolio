import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/**
 * Pré-carrega as fontes de título, rótulo e texto (só latin) no index.html,
 * para o texto não pular quando elas chegam (CLS do Lighthouse).
 */
function preCarregarFontes(): Plugin {
  const fontes = [
    /^anton-latin-400-normal-.+\.woff2$/,
    /^dm-serif-display-latin-400-italic-.+\.woff2$/,
    /^share-tech-mono-latin-400-normal-.+\.woff2$/,
    /^inter-latin-400-normal-.+\.woff2$/,
  ]
  return {
    name: 'pre-carregar-fontes',
    apply: 'build',
    transformIndexHtml(_html, ctx) {
      const arquivos = Object.keys(ctx.bundle ?? {}).filter((nome) =>
        fontes.some((padrao) => padrao.test(nome.split('/').pop() ?? '')),
      )
      return arquivos.map((arquivo) => ({
        tag: 'link',
        attrs: { rel: 'preload', href: `/${arquivo}`, as: 'font', type: 'font/woff2', crossorigin: '' },
        injectTo: 'head',
      }))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), preCarregarFontes()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    // A API Go roda em :8080 no desenvolvimento; em produção o Nginx faz o proxy de /api.
    proxy: {
      '/api': 'http://localhost:8080',
    },
  },
})
