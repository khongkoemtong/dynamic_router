import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import Router from './router/Router'
import Card from './pages/FetchJson'
import FetchJson from './pages/FetchJson'
import Asy from './FetchAPI/Asy'
import Axios from './FetchAPI/Axios'
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <Axios/>
  </StrictMode>,
)
