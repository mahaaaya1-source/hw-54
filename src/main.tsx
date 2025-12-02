import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './containers/App'
import './containers/App.css'

const rootEl = document.getElementById('root') as HTMLElement

createRoot(rootEl).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
