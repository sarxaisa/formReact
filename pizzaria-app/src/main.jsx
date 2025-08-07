import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Primeiro from './components/Primeiro.jsx'
import Segundo from './components/Segundo.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Primeiro/>
    <Segundo/>
  </StrictMode>,
)
