import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import App from './App.tsx'
import { store } from './store'
import { setAuthToken } from './api/axios'
import './index.css'

// =============================================================
// Synchronisation Redux ↔ Axios
// =============================================================
// store.subscribe() s'exécute à CHAQUE action dispatchée dans Redux.
// On y détecte les changements de token et met à jour le header
// Authorization d'Axios automatiquement.
// → Quand l'user se connecte : token apparaît → header injecté
// → Quand l'user se déconnecte : token = null → header retiré
// → Toutes les requêtes futures sont automatiquement authentifiées
// =============================================================
let currentToken = store.getState().auth.token;
setAuthToken(currentToken);

store.subscribe(() => {
  const newToken = store.getState().auth.token;
  if (newToken !== currentToken) {
    currentToken = newToken;
    setAuthToken(newToken);
  }
});

// =============================================================
// Hiérarchie des Providers (séance 5)
// =============================================================
//   <BrowserRouter>      ← routing
//     <Provider store>   ← Redux store (REMPLACE AuthProvider)
//       <App />
//     </Provider>
//   </BrowserRouter>
// =============================================================
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <App />
      </Provider>
    </BrowserRouter>
  </React.StrictMode>,
)
