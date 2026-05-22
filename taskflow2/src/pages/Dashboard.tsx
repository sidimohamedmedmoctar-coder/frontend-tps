// =============================================================
// Dashboard.tsx — Page principale avec CRUD + sélecteur de Header
// =============================================================
// On peut basculer entre 3 versions du Header (CSS Modules / MUI / Bootstrap)
// pour comparer visuellement et techniquement.
// =============================================================

import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../features/auth/AuthContext';
import api from '../api/axios';
import Header from '../components/Header';
import HeaderMUI from '../components/HeaderMUI';
import HeaderBS from '../components/HeaderBS';
import Sidebar from '../components/Sidebar';
import MainContent from '../components/MainContent';
import ProjectForm from '../components/ProjectForm';
import styles from './Dashboard.module.css';

interface Project { id: string; name: string; color: string; }
interface Column { id: string; title: string; tasks: string[]; }

type HeaderVersion = 'css' | 'mui' | 'bootstrap';

export default function Dashboard() {
  const { state: authState, dispatch } = useAuth();

  // États UI
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [headerVersion, setHeaderVersion] = useState<HeaderVersion>('css');

  // États données
  const [projects, setProjects] = useState<Project[]>([]);
  const [columns, setColumns] = useState<Column[]>([]);

  // États requêtes
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ===== GET — chargement initial =====
  useEffect(() => {
    async function fetchData() {
      try {
        const [projRes, colRes] = await Promise.all([
          api.get('/projects'),
          api.get('/columns'),
        ]);
        setProjects(projRes.data);
        setColumns(colRes.data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  function handleAxiosError(err: unknown): string {
    if (axios.isAxiosError(err)) {
      return err.response?.data?.message || `Erreur ${err.response?.status ?? 'réseau'}`;
    }
    return 'Erreur inconnue';
  }

  // ===== POST =====
  async function addProject(name: string, color: string) {
    setSaving(true);
    setError(null);
    try {
      const { data } = await api.post('/projects', { name, color });
      setProjects(prev => [...prev, data]);
    } catch (err) {
      setError(handleAxiosError(err));
    } finally {
      setSaving(false);
    }
  }

  // ===== PUT =====
  async function renameProject(project: Project) {
    const newName = prompt('Nouveau nom :', project.name);
    if (!newName || newName.trim() === '' || newName === project.name) return;

    setSaving(true);
    setError(null);
    try {
      const { data } = await api.put(`/projects/${project.id}`, {
        ...project,
        name: newName
      });
      setProjects(prev => prev.map(p => p.id === project.id ? data : p));
    } catch (err) {
      setError(handleAxiosError(err));
    } finally {
      setSaving(false);
    }
  }

  // ===== DELETE =====
  async function deleteProject(id: string) {
    if (!confirm('Êtes-vous sûr ?')) return;
    setSaving(true);
    setError(null);
    try {
      await api.delete(`/projects/${id}`);
      setProjects(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      setError(handleAxiosError(err));
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className={styles.loading}>Chargement...</div>;

  // Props communes aux 3 versions du Header
  const headerProps = {
    title: 'TaskFlow',
    onMenuClick: () => setSidebarOpen(p => !p),
    userName: authState.user?.name,
    onLogout: () => dispatch({ type: 'LOGOUT' }),
  };

  return (
    <div className={styles.layout}>
      {/* Sélecteur de version du Header (outil pédagogique) */}
      <div style={{
        background: '#fffbe6',
        padding: '6px 12px',
        fontSize: '0.85rem',
        borderBottom: '1px solid #ffe58f',
        display: 'flex',
        gap: '8px',
        alignItems: 'center'
      }}>
        <strong>Version du Header :</strong>
        <button
          onClick={() => setHeaderVersion('css')}
          style={{
            padding: '4px 10px',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            background: headerVersion === 'css' ? '#1B8C3E' : '#ddd',
            color: headerVersion === 'css' ? 'white' : '#333'
          }}
        >
          CSS Modules
        </button>
        <button
          onClick={() => setHeaderVersion('mui')}
          style={{
            padding: '4px 10px',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            background: headerVersion === 'mui' ? '#1B8C3E' : '#ddd',
            color: headerVersion === 'mui' ? 'white' : '#333'
          }}
        >
          Material UI
        </button>
        <button
          onClick={() => setHeaderVersion('bootstrap')}
          style={{
            padding: '4px 10px',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            background: headerVersion === 'bootstrap' ? '#1B8C3E' : '#ddd',
            color: headerVersion === 'bootstrap' ? 'white' : '#333'
          }}
        >
          Bootstrap
        </button>
      </div>

      {/* Affichage du Header selon la version sélectionnée */}
      {headerVersion === 'css' && <Header {...headerProps} />}
      {headerVersion === 'mui' && <HeaderMUI {...headerProps} />}
      {headerVersion === 'bootstrap' && <HeaderBS {...headerProps} />}

      <div className={styles.body}>
        <Sidebar projects={projects} isOpen={sidebarOpen} />

        <div className={styles.content}>
          <div className={styles.toolbar}>
            {!showForm ? (
              <button
                className={styles.addBtn}
                onClick={() => setShowForm(true)}
                disabled={saving}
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
                    disabled={saving}
                    style={{ background: '#3498db' }}
                  >
                    ✎ {p.name}
                  </button>
                  <button
                    className={styles.addBtn}
                    onClick={() => deleteProject(p.id)}
                    disabled={saving}
                    style={{ background: '#e74c3c' }}
                  >
                    🗑
                  </button>
                </span>
              ))}
            </div>
          )}

          <MainContent columns={columns} />
        </div>
      </div>
    </div>
  );
}
