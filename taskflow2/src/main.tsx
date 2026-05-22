import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import { AuthProvider } from './features/auth/AuthContext'

// ⚠️ IMPORTANT : import du CSS Bootstrap GLOBAL
// Sans cette ligne, react-bootstrap ne fonctionne pas (les classes utilitaires
// comme "px-3", "d-flex", "ms-auto" ne seraient pas reconnues).
// MUI, lui, n'a pas besoin de cet import car il injecte ses styles
// dynamiquement via @emotion à l'exécution.
import 'bootstrap/dist/css/bootstrap.min.css'

import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
