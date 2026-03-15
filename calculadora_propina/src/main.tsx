import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import TipCalculatorApp from './TipCalculatorApp.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TipCalculatorApp />
  </StrictMode>,
)
