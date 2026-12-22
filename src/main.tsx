import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Fontes hospedadas no próprio site (a CSP não deixa carregar de fora).
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource/atkinson-hyperlegible/latin-400.css'
import '@fontsource/atkinson-hyperlegible/latin-700.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
