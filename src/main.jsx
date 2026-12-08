// O CSS global vem primeiro para que o CSS de cada componente possa sobrescrevê-lo
import './styles/global.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

// O service worker é registrado automaticamente pelo vite-plugin-pwa
// (registerType: 'autoUpdate').
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
