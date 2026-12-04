import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './AppCompany.css'
import App from './AppCompany.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
