import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { HelmetProvider } from 'react-helmet-async'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* HelmetProvider must be the outermost wrapper for react-helmet-async
        to safely manage <head> tags — including during prerender (Step 4). */}
    <HelmetProvider>
      <BrowserRouter>
        {/* reducedMotion="user" disables transforms/animations for visitors who
            set "prefers-reduced-motion" in their OS. */}
        <MotionConfig reducedMotion="user">
          <App />
        </MotionConfig>
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
)
