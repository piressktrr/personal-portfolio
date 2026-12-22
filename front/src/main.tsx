import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/i18n'
import { PreferenciasProvider } from '@/preferencias/PreferenciasProvider'
import '@/styles/global.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PreferenciasProvider>
      <p className="t-display-l text-texto">Pedro Pires</p>
    </PreferenciasProvider>
  </StrictMode>,
)
