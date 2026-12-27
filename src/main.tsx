import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import './utils/store'
import App from './App'
import './styles/index.css'
import { season } from './data/seasons'

document.documentElement.dataset.season = season.id

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <MotionConfig reducedMotion="never">
        <App />
      </MotionConfig>
    </BrowserRouter>
  </StrictMode>,
)
