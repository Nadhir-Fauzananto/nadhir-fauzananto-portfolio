import './i18n.ts'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import App from './App.tsx'

const rootElement = document.getElementById("root")
if (rootElement === null) {
  throw new Error('Element of id "root" does not exist. Check the index.html file.')
} else {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}


