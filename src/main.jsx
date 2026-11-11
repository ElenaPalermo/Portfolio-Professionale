import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Порядок импортов стилей важен:
// 1) шрифт, 2) переменные (их используют все остальные стили), 3) глобальные стили.
import '@fontsource-variable/inter'
import './styles/variables.css'
import './styles/global.css'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
