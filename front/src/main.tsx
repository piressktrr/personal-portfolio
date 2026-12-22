import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import { rotas } from '@/app/rotas'
import { saudarNoConsole } from '@/ascii/console'
import '@/i18n'
import { PreferenciasProvider } from '@/preferencias/PreferenciasProvider'
import '@/styles/global.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PreferenciasProvider>
      <RouterProvider router={rotas} />
    </PreferenciasProvider>
  </StrictMode>,
)

saudarNoConsole()
