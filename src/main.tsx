import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import DatabaseVisualisation from './DatabaseVisualisation'
// import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DatabaseVisualisation />
  </StrictMode>,
)
