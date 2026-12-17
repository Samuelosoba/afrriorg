import '@fontsource-variable/manrope';
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

const container = document.getElementById('root')
let initialData
try {
  initialData = JSON.parse(document.getElementById('afrii-data')?.textContent || 'null') || undefined
} catch {
  initialData = undefined
}
const app = (
  <StrictMode>
    <BrowserRouter>
      <App initialData={initialData} />
    </BrowserRouter>
  </StrictMode>
)
// Prerendered pages are hydrated. The app shell (admin and content added after
// the last build) and Paystack's return to /donate?reference=... render fresh,
// because their HTML cannot match the static markup.
const returningFromCheckout =
  location.pathname.replace(/\/+$/, '') === '/donate' &&
  new URLSearchParams(location.search).has('reference')
if (container.firstElementChild && !returningFromCheckout) {
  hydrateRoot(container, app)
} else {
  container.replaceChildren()
  createRoot(container).render(app)
}
