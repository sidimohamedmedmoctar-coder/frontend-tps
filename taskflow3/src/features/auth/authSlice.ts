// =============================================================
// authSlice.ts — Slice Redux Toolkit pour l'authentification
// =============================================================
// Un "slice" Redux Toolkit = state + reducers + actions générées automatiquement.
// Remplace à lui seul : authReducer.ts + AuthContext.tsx + actions dispatchées
//
// Avantages vs notre ancien useReducer + Context :
// 1. Moins de boilerplate (pas de switch/case, pas de types d'action manuels)
// 2. Immer intégré → on peut "muter" le state, RTK fait l'immutabilité en coulisse
// 3. Actions auto-générées : authSlice.actions.loginStart() prêtes à dispatcher
// 4. DevTools Redux : voyage dans le temps, inspection de chaque action
// =============================================================

import { createSlice } from '@reduxjs/toolkit';
import type {PayloadAction} from '@reduxjs/toolkit';

interface User {
  id: string;
  email: string;
  name: string;
}

interface AuthState {
  user: User | null;
  token: string | null;        // 🆕 Token JWT (séance 5)
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  token: null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',  // préfixe utilisé dans les types d'action : "auth/loginStart"
  initialState,

  reducers: {
    // ⚡ MAGIE D'IMMER ⚡
    // Ces fonctions ressemblent à des mutations (state.loading = true)
    // mais Immer transforme ça en création d'un NOUVEL OBJET en coulisse.
    // → On garde l'immutabilité de Redux sans la verbosité du spread (...).

    loginStart(state) {
      state.loading = true;
      state.error = null;
    },

    // PayloadAction<T> : type fourni par RTK qui décrit la forme de l'action
    // { type: 'auth/loginSuccess', payload: { user, token } }
    loginSuccess(state, action: PayloadAction<{ user: User; token: string }>) {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.loading = false;
      state.error = null;
    },

    loginFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
      state.user = null;
      state.token = null;
    },

    logout(state) {
      state.user = null;
      state.token = null;
      state.loading = false;
      state.error = null;
    },
  },
});

// RTK génère automatiquement des "action creators" :
//   loginStart()                              → { type: 'auth/loginStart' }
//   loginSuccess({ user, token })             → { type: 'auth/loginSuccess', payload: {...} }
// Plus besoin de taper { type: 'LOGIN_START' } à la main !
export const { loginStart, loginSuccess, loginFailure, logout } = authSlice.actions;

// On exporte le reducer pour le brancher dans le store
export default authSlice.reducer;