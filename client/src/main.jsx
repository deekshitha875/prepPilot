import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const rootEl = document.getElementById('root')

try {
  createRoot(rootEl).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
} catch (e) {
  rootEl.innerHTML = `<div style="padding:40px;font-family:monospace;color:red;"><h2>Startup Error</h2><pre>${e.message}\n${e.stack}</pre></div>`
  console.error('App failed to mount:', e)
}
