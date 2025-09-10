import { StrictMode } from 'react'
import * as Sentry from "@sentry/browser";
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const dsn_key = import.meta.env.VITE_SENTRY_DSN_KEY;

Sentry.init({ dsn: dsn_key });

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
