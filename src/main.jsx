import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";
import App from './App.jsx'
import Footer from './components/Footer.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
      <Footer />
    </MotionConfig>
    <Analytics />
  </StrictMode>
)