import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import Router from './router/Router'
import Card from './pages/FetchJson'
import FetchJson from './pages/FetchJson'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FetchJson/>
  </StrictMode>,
)
