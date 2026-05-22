// =============================================================
// App.tsx — Configuration des ROUTES
// =============================================================
// Ce composant ne fait plus que définir le mapping URL → composant.
// Plus de logique métier ici, c'est de la pure configuration.
// =============================================================

import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './features/auth/Login';
import Dashboard from './pages/Dashboard';
import ProjectDetail from './pages/ProjectDetail';
import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    // <Routes> = conteneur qui choisit UNE seule <Route> à rendre selon l'URL
    <Routes>
      {/* Route publique : page de login */}
      <Route path="/login" element={<Login />} />

      {/* Route protégée : Dashboard */}
      {/* Le wrapping par <ProtectedRoute> redirige vers /login si pas connecté */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      {/* Route DYNAMIQUE : :id est un paramètre récupéré via useParams() */}
      {/* /projects/1, /projects/42... matchent tous cette route */}
      <Route
        path="/projects/:id"
        element={
          <ProtectedRoute>
            <ProjectDetail />
          </ProtectedRoute>
        }
      />

      {/* Racine "/" → redirection vers /dashboard */}
      {/* replace : ne pas garder "/" dans l'historique */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      {/* Route CATCH-ALL : "*" matche tout ce qui n'a pas matché avant */}
      {/* On redirige vers /dashboard pour les URL inconnues */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
