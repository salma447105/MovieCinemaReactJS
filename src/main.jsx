import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import { funMovie } from './contexts/movieContext'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  // <funMovie>
    <App />
  // </funMovie>
  /* </StrictMode>, */
)
