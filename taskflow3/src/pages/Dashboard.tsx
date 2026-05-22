// =============================================================
// Dashboard.tsx — Page principale (séance 5)
// =============================================================
// Changements depuis la séance 4 :
// 1. Logique CRUD extraite dans useProjects() → composant beaucoup plus court
// 2. Auth via Redux (useSelector / useDispatch) au lieu de useAuth
// 3. useCallback pour stabiliser les références des fonctions passées en props
//    → MainContent (memoisé) ne re-render pas inutilement
// =============================================================

import { useState, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store';
import { logout } from '../features/auth/authSlice';
import useProjects from '../hooks/useProjects';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import MainContent from '../components/MainContent';
import ProjectForm from '../components/ProjectForm';
import styles from './Dashboard.module.css';

export default function Dashboard() {
  // ===== Redux : auth =====
  const user = useSelector((state: RootState) => state.auth.user);
  const dispatch = useDispatch();

  // ===== Custom hook : tout le CRUD en une ligne ! =====
  const {
    projects,
    columns,
    loading,
    error,
    addProject,
    renameProject,
    deleteProject,
  } = useProjects();

  // ===== États LOCAUX (UI uniquement) =====
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showForm, setShowForm] = useState(false);

  // ===== useCallback : stabiliser les références des fonctions =====
  // Sans useCallback : à chaque render de Dashboard, une NOUVELLE fonction est créée
  // → Si on la passe en prop à un composant memoisé, la prop change de référence
  // → Le composant memoisé re-render quand même (memo perd son intérêt)
  //
  // useCallback(fn, deps) : garde la même référence tant que les deps ne changent pas
  //
  // Ici, [] vide → la fonction est créée UNE FOIS et ne change jamais.
  // (On peut le faire car setSidebarOpen est garanti stable par React)
  const toggleSidebar = useCallback(() => {
    setSidebarOpen(prev => !prev);
  }, []);

  const handleLogout = useCallback(() => {
    dispatch(logout());
  }, [dispatch]);

  if (loading) return <div className={styles.loading}>Chargement...</div>;

  return (
    <div className={styles.layout}>
      <Header
        title="TaskFlow"
        onMenuClick={toggleSidebar}        // ← référence stable grâce à useCallback
        userName={user?.name}
        onLogout={handleLogout}
      />

      <div className={styles.body}>
        {/* Sidebar memoisée : ne re-render que si projects ou isOpen changent */}
        <Sidebar projects={projects} isOpen={sidebarOpen} />

        <div className={styles.content}>
          <div className={styles.toolbar}>
            {!showForm ? (
              <button
                className={styles.addBtn}
                onClick={() => setShowForm(true)}
              >
                + Nouveau projet
              </button>
            ) : (
              <ProjectForm
                submitLabel="Créer"
                onSubmit={(name, color) => {
                  addProject(name, color);
                  setShowForm(false);
                }}
                onCancel={() => setShowForm(false)}
              />
            )}

            {error && <div className={styles.error}>{error}</div>}
          </div>

          {projects.length > 0 && (
            <div className={styles.toolbar}>
              <strong>Actions rapides :</strong>
              {projects.map(p => (
                <span key={p.id} style={{ display: 'flex', gap: '0.25rem' }}>
                  <button
                    className={styles.addBtn}
                    onClick={() => renameProject(p)}
                    style={{ background: '#3498db' }}
                  >
                    ✎ {p.name}
                  </button>
                  <button
                    className={styles.addBtn}
                    onClick={() => deleteProject(p.id)}
                    style={{ background: '#e74c3c' }}
                  >
                    🗑
                  </button>
                </span>
              ))}
            </div>
          )}

          {/* MainContent memoisé : ne re-render que si columns change */}
          {/* Toggle sidebar → Dashboard re-render → mais columns reste la MÊME RÉFÉRENCE */}
          {/* → MainContent ne re-render PAS. Optimisation visible dans la console. */}
          <MainContent columns={columns} />
        </div>
      </div>
    </div>
  );
}
