import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Graphstash from './Graphstash.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Graphstash />
  </StrictMode>,
)
