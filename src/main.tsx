import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.tsx'
import DatabaseVisualisation from './DatabaseVisualisation.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DatabaseVisualisation />
  </StrictMode>,
)
