import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ElementInspector from './components/ElementInspector.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <ElementInspector>
    <App />
    </ElementInspector>
  </StrictMode>,
)
