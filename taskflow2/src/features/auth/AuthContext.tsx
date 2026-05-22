// =============================================================
// AuthContext.tsx — Partage de l'état d'auth dans toute l'app
// =============================================================
// Le Context résout le problème du "props drilling" : passer une prop
// à travers 5 composants juste pour qu'un enfant lointain l'utilise.
// Avec Context, n'importe quel composant enfant peut consommer la valeur.
// =============================================================

import { createContext, useContext, useReducer } from 'react';
import type { ReactNode } from 'react';
import { authReducer, initialState } from './authReducer';
import type { AuthState, AuthAction } from './authReducer';

// Type de la valeur que le Context va exposer aux consommateurs
interface AuthContextType {
  state: AuthState;                       // l'état actuel d'auth
  dispatch: React.Dispatch<AuthAction>;   // la fonction pour envoyer des actions
}

// Création du Context. Valeur par défaut = null pour pouvoir détecter
// un usage en dehors du Provider (voir useAuth ci-dessous).
const AuthContext = createContext<AuthContextType | null>(null);

// Le Provider : composant qui rend le Context disponible à tous ses enfants.
// On l'enveloppe autour de l'app entière dans main.tsx.
export function AuthProvider({ children }: { children: ReactNode }) {
  // useReducer = useState pour un état complexe avec plusieurs transitions.
  // Retourne [état_actuel, dispatch].
  // On envoie des actions via dispatch({ type: '...', payload: ... }).
  const [state, dispatch] = useReducer(authReducer, initialState);

  return (
    // Tout ce qui est rendu dans <AuthProvider>...</AuthProvider>
    // peut accéder à { state, dispatch } via useAuth()
    <AuthContext.Provider value={{ state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
}

// =============================================================
// Custom hook useAuth
// =============================================================
// Permet d'utiliser le Context proprement avec une seule ligne :
//   const { state, dispatch } = useAuth();
// Au lieu de :
//   const ctx = useContext(AuthContext);
//   if (!ctx) throw...
// =============================================================
export function useAuth() {
  const context = useContext(AuthContext);

  // Garde-fou : si on appelle useAuth() en dehors d'un <AuthProvider>,
  // context vaudra null. On lève une erreur explicite plutôt que
  // d'avoir un crash mystérieux plus tard (state.user undefined etc.).
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }

  return context;
}
