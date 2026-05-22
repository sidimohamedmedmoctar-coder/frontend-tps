// =============================================================
// ProtectedRoute.tsx — Garde de routes (migré vers Redux)
// =============================================================
// Partie "À VOUS" : remplacer useAuth() par useSelector().
// =============================================================

import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';

interface Props {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: Props) {
  // Avant : const { state } = useAuth();
  // Maintenant : on lit directement le user depuis le store Redux
  // Note : on sélectionne UNIQUEMENT user (pas tout le slice) pour
  // éviter les re-renders inutiles si loading/error changent.
  const user = useSelector((state: RootState) => state.auth.user);

  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return <>{children}</>;
}
