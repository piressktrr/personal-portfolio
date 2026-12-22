import { createBrowserRouter } from 'react-router'
import { Blog } from '@/paginas/Blog'
import { ErroServidor } from '@/paginas/ErroServidor'
import { Inicio } from '@/paginas/Inicio'
import { NaoEncontrada } from '@/paginas/NaoEncontrada'
import { Post } from '@/paginas/Post'
import { Sobre } from '@/paginas/Sobre'
import { Layout } from './Layout'

/**
 * Rotas do site (front/CLAUDE.md). Cada página tem endereço próprio.
 * O Nginx devolve o index.html para qualquer rota (fallback da SPA).
 */
export const rotas = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        // Erro inesperado numa página: mostra a tela 50X dentro do menu e do rodapé.
        errorElement: <ErroServidor />,
        children: [
          { index: true, element: <Inicio /> },
          { path: 'sobre', element: <Sobre /> },
          { path: 'blog', element: <Blog /> },
          { path: 'blog/:slug', element: <Post /> },
          { path: 'erro', element: <ErroServidor /> },
          { path: '*', element: <NaoEncontrada /> },
        ],
      },
    ],
  },
])
