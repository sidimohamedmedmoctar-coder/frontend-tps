// =============================================================
// store.ts — Store Redux centralisé
// =============================================================
// Le STORE est la "boîte" qui contient tout le state global de l'app.
// Un seul store par app, contenant plusieurs slices (auth, projects, ui...).
//
// configureStore() de RTK fait beaucoup de choses gratuitement :
// - Configure Redux DevTools (extension navigateur)
// - Active le middleware "redux-thunk" (pour les actions asynchrones)
// - Ajoute des vérifications de sécurité en dev (state non sérialisable...)
// =============================================================

import { configureStore } from '@reduxjs/toolkit';
import authReducer from './features/auth/authSlice';

export const store = configureStore({
  reducer: {
    // Chaque clé = un slice du state
    // state.auth contiendra ce que retourne authReducer
    // Pour ajouter d'autres features : reducer: { auth, projects, ui, ... }
    auth: authReducer,
  },
});

// =============================================================
// Types TypeScript exportés depuis le store
// =============================================================
// On les utilise dans les composants pour typer useSelector et useDispatch.

// RootState = forme COMPLÈTE du state global
// Inféré automatiquement depuis store.getState() → pas besoin de l'écrire à la main
// Si on ajoute un slice, RootState se met à jour tout seul. Type-safety automatique.
export type RootState = ReturnType<typeof store.getState>;

// AppDispatch = type de la fonction dispatch (avec support des thunks asynchrones)
export type AppDispatch = typeof store.dispatch;