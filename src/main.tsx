import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/globals.css'
import App from './App'

const container = document.getElementById('root')!

// Prerendered pages already contain the page markup, so attach to it.
// Dev mode and unknown routes have an empty root, so render from scratch.
if (container.hasChildNodes()) {
  hydrateRoot(
    container,
    <StrictMode>
      <App />
    </StrictMode>
  )
} else {
  createRoot(container).render(
    <StrictMode>
      <App />
    </StrictMode>
  )
}
