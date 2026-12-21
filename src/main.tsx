import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import "./styles/index.css";
import App from './App.tsx'

// точка входу у react-застосунок: монтує <App /> у DOM-вузол #root
createRoot(document.getElementById('root')!).render(
  // StrictMode допомагає під час розробки виявляти потенційні проблеми й зайві побічні ефекти
  <StrictMode>
    {/* BrowserRouter вмикає маршрутизацію на основі URL браузера (History API) */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
