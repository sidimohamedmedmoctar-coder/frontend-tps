// =============================================================
// ProtectedRoute.tsx — Garde de routes
// =============================================================
// Wrapper qui protège ses enfants : si l'user n'est pas connecté,
// il est redirigé vers /login. Sinon, on rend les enfants normalement.
//
// Usage :
//   <Route path="/dashboard" element={
//     <ProtectedRoute><Dashboard /></ProtectedRoute>
//   } />
// =============================================================

import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../features/auth/AuthContext';

interface Props {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: Props) {
  const { state } = useAuth();

  // useLocation : récupère l'URL actuelle (pathname, search, state...)
  // On veut mémoriser OÙ l'user voulait aller pour l'y renvoyer après login
  const location = useLocation();

  if (!state.user) {
    // <Navigate /> : composant qui déclenche une redirection au render
    //
    // - to="/login" : destination
    // - state={{ from: location.pathname }} : on transmet le chemin demandé
    //   au composant Login qui pourra rediriger vers ce chemin après connexion
    // - replace : remplace l'entrée dans l'historique (cf. Q2)
    //   → si l'user fait "Retour", il ne revient PAS sur /login
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  // Fragment <>...</> : permet de rendre les enfants sans wrapper inutile
  return <>{children}</>;
}
