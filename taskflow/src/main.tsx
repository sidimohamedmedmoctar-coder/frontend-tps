import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import { AuthProvider } from './features/auth/AuthContext'
import './index.css'

// =============================================================
// Hiérarchie des Providers (ordre IMPORTANT)
// =============================================================
//
//   <BrowserRouter>           ← active le routing dans toute l'app
//     <AuthProvider>          ← rend useAuth() disponible partout
//       <App />               ← contient <Routes> qui définit les routes
//     </AuthProvider>
//   </BrowserRouter>
//
// BrowserRouter doit être le PLUS HAUT pour que useNavigate, useLocation,
// useParams... fonctionnent dans tout le sous-arbre, y compris dans
// AuthContext si jamais on y utilise des hooks de routing.
// =============================================================

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
