import { createBrowserRouter } from 'react-router'
import { ErroServidor } from '@/paginas/ErroServidor'
import { Layout } from './Layout'

/**
 * Rotas do site (front/CLAUDE.md). Cada página tem endereço próprio e é baixada só quando
 * alguém entra nela; a tela de erro vem junto do site, porque precisa abrir sem rede.
 * O Nginx devolve o index.html para qualquer rota (fallback da SPA).
 */
export const rotas = createBrowserRouter([
  {
    element: <Layout />,
    HydrateFallback: () => null,
    children: [
      {
        // Erro inesperado numa página: mostra a tela 50X dentro do menu e do rodapé.
        errorElement: <ErroServidor />,
        children: [
          { index: true, lazy: async () => ({ Component: (await import('@/paginas/Inicio')).Inicio }) },
          { path: 'sobre', lazy: async () => ({ Component: (await import('@/paginas/Sobre')).Sobre }) },
          { path: 'blog', lazy: async () => ({ Component: (await import('@/paginas/Blog')).Blog }) },
          { path: 'blog/:slug', lazy: async () => ({ Component: (await import('@/paginas/Post')).Post }) },
          { path: 'erro', element: <ErroServidor /> },
          { path: '*', lazy: async () => ({ Component: (await import('@/paginas/NaoEncontrada')).NaoEncontrada }) },
        ],
      },
    ],
  },
])
