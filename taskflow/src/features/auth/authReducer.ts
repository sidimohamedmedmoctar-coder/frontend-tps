// =============================================================
// authReducer.ts — Logique pure des transitions d'état
// =============================================================
// Un reducer est une fonction PURE : (état, action) → nouvel état
// Aucun effet de bord (pas de fetch, pas de console.log, pas de setState).
// Cela permet à React de l'appeler en toute sécurité pendant le render.
// =============================================================

// Forme d'un utilisateur connecté (sans le password !)
export interface User {
  id: string;
  email: string;
  name: string;
}

// Forme COMPLÈTE de l'état d'authentification
export interface AuthState {
  user: User | null;       // null = pas connecté
  loading: boolean;        // true = requête en cours
  error: string | null;    // message d'erreur ou null
}

// Toutes les actions possibles, typées avec une "discriminated union"
// Chaque action a un "type" différent qui permet au switch de bien typer le payload
export type AuthAction =
  | { type: 'LOGIN_START' }                           // pas de payload
  | { type: 'LOGIN_SUCCESS'; payload: User }          // payload = user
  | { type: 'LOGIN_FAILURE'; payload: string }        // payload = message d'erreur
  | { type: 'LOGOUT' };                               // pas de payload

// État initial : personne n'est connecté
export const initialState: AuthState = {
  user: null,
  loading: false,
  error: null,
};

// La fonction reducer : reçoit (état actuel, action) et retourne le NOUVEL état.
// IMPORTANT : on ne mutate JAMAIS l'état, on retourne un nouvel objet.
export function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN_START':
      // Début de la requête → on reset user/error et on active le loading
      return { user: null, loading: true, error: null };

    case 'LOGIN_SUCCESS':
      // Connexion réussie → on stocke le user, on désactive loading
      return { user: action.payload, loading: false, error: null };

    case 'LOGIN_FAILURE':
      // Échec → on stocke le message d'erreur
      return { user: null, loading: false, error: action.payload };

    case 'LOGOUT':
      // Déconnexion → retour à l'état initial
      return initialState;

    default:
      // Sécurité : action inconnue → on ne change rien
      return state;
  }
}