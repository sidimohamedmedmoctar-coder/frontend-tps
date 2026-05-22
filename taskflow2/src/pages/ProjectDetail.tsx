// =============================================================
// ProjectDetail.tsx — Page détail d'un projet
// =============================================================
// Accessible via /projects/:id grâce au paramètre dynamique de la route.
// On récupère l'id avec useParams() puis on fait un GET /projects/:id.
// =============================================================

import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../features/auth/AuthContext';
import api from '../api/axios';
import Header from '../components/Header';
import styles from './ProjectDetail.module.css';

interface Project { id: string; name: string; color: string; }

export default function ProjectDetail() {
  // useParams : extrait les paramètres dynamiques de la route
  // Si la route est "/projects/:id" et l'URL "/projects/42" → id = "42"
  const { id } = useParams();

  const navigate = useNavigate();
  const { state: authState, dispatch } = useAuth();

  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/projects/${id}`)
      .then(res => setProject(res.data))
      // En cas d'erreur (id inexistant → 404), on redirige vers /dashboard
      .catch(() => navigate('/dashboard'))
      .finally(() => setLoading(false));

    // ✅ BUG 1 CORRIGÉ : on ajoute "id" et "navigate" aux dépendances
    //
    // Avec [], le useEffect ne se déclenche QU'UNE SEULE FOIS au montage.
    // Mais avec React Router, quand on passe de /projects/1 à /projects/2,
    // le COMPOSANT N'EST PAS DÉMONTÉ — c'est juste l'URL qui change !
    // → useParams() retourne le nouvel id MAIS le useEffect ne se redéclenche pas
    // → on garde l'ancien projet à l'écran. Bug invisible mais réel.
    //
    // Avec [id, navigate], le useEffect se redéclenche à chaque changement d'id.
    // ESLint rule "react-hooks/exhaustive-deps" aurait détecté ce bug.
  }, [id, navigate]);

  if (loading) return <div className={styles.loading}>Chargement...</div>;
  if (!project) return null;

  return (
    <div className={styles.layout}>
      <Header
        title="TaskFlow"
        onMenuClick={() => navigate('/dashboard')}
        // ✅ BUG 2 CORRIGÉ : authState.user?.name au lieu de authState.user.name
        //
        // TypeScript devrait râler car user peut être null (selon le type AuthState).
        // En pratique, ProtectedRoute garantit qu'on n'arrive ici que connecté,
        // mais il vaut mieux écrire du code défensif :
        //   - authState.user?.name → "Admin" si connecté, undefined sinon
        //   - authState.user.name  → 💥 TypeError si user vaut null
        //
        // L'optional chaining ?. court-circuite et retourne undefined si null/undefined,
        // au lieu de planter.
        userName={authState.user?.name}
        onLogout={() => dispatch({ type: 'LOGOUT' })}
      />

      <main className={styles.main}>
        <div className={styles.header}>
          <span className={styles.dot} style={{ background: project.color }} />
          <h2>{project.name}</h2>
        </div>
        <p className={styles.info}>Projet ID: {project.id}</p>
      </main>
    </div>
  );
}
