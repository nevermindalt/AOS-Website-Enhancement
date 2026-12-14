import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { I18nProvider } from './i18n/I18nProvider.jsx'
import { ThemeProvider } from './lib/theme.jsx'
import './styles/style.css'
import './styles/dk.css'
import './styles/ring.css'

// Apparitions au défilement : activées avant le rendu (pas de clignotement), sauf si l'appareil limite les animations
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.body.classList.add('rv-on')
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <I18nProvider>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </I18nProvider>
    </BrowserRouter>
  </React.StrictMode>
)
