import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'   // ← เพิ่ม
import './index.css'
import App from './App.tsx'
import AuthProvider from './auth/AuthProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>      {/* ← เพิ่ม */}
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>     {/* ← เพิ่ม */}
  </StrictMode>,
)