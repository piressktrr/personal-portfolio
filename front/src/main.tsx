import { StrictMode } from 'react'
import './styles/global.css'
import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <p className="t-display-l text-texto">Pedro Pires</p>
  </StrictMode>,
)
