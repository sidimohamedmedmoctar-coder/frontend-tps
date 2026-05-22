// =============================================================
// Dashboard.tsx — Page principale avec CRUD complet
// =============================================================
// CRUD = Create (POST) / Read (GET) / Update (PUT) / Delete (DELETE)
// On gère les 4 opérations sur les projets, plus la gestion d'erreurs
// et l'état de chargement (saving).
// =============================================================

import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../features/auth/AuthContext';
import api from '../api/axios';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import MainContent from '../components/MainContent';
import ProjectForm from '../components/ProjectForm';
import styles from './Dashboard.module.css';

interface Project { id: string; name: string; color: string; }
interface Column { id: string; title: string; tasks: string[]; }

export default function Dashboard() {
  const { state: authState, dispatch } = useAuth();

  // États UI
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showForm, setShowForm] = useState(false);

  // États données
  const [projects, setProjects] = useState<Project[]>([]);
  const [columns, setColumns] = useState<Column[]>([]);

  // États requêtes
  const [loading, setLoading] = useState(true);  // chargement initial GET
  const [saving, setSaving] = useState(false);   // requête en cours (POST/PUT/DELETE)
  const [error, setError] = useState<string | null>(null);

  // ===== GET — chargement initial des données =====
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

  // ===== Helper : extraire un message d'erreur d'une exception Axios =====
  // Évite de répéter le même bloc dans chaque catch
  function handleAxiosError(err: unknown): string {
    if (axios.isAxiosError(err)) {
      // err.response existe si le serveur a répondu avec un code d'erreur (4xx, 5xx)
      // err.response peut être undefined si le serveur n'a jamais répondu (réseau, timeout)
      return err.response?.data?.message || `Erreur ${err.response?.status ?? 'réseau'}`;
    }
    return 'Erreur inconnue';
  }

  // ===== POST — Ajouter un projet =====
  async function addProject(name: string, color: string) {
    setSaving(true);
    setError(null);

    try {
      // POST /projects avec le body { name, color }
      // json-server génère automatiquement un id
      const { data } = await api.post('/projects', { name, color });

      // Mise à jour OPTIMISTE du state local sans refaire un GET :
      // [...prev, data] = on copie l'ancien tableau + on ajoute le nouveau projet
      setProjects(prev => [...prev, data]);
    } catch (err) {
      setError(handleAxiosError(err));
    } finally {
      setSaving(false);
    }
  }

  // ===== PUT — Renommer un projet =====
  async function renameProject(project: Project) {
    // 1. prompt() : boîte de dialogue native du navigateur
    //    Retourne la valeur saisie ou null si l'user annule
    const newName = prompt('Nouveau nom :', project.name);

    // 2. Validation : null (annulé) OU vide après trim OU identique à l'ancien → on quitte
    if (!newName || newName.trim() === '' || newName === project.name) {
      return;
    }

    setSaving(true);
    setError(null);

    try {
      // 3. PUT remplace TOUT l'objet sur le serveur. On envoie donc l'ancien projet
      //    mis à jour avec le nouveau nom : { ...project, name: newName }
      //    Sinon, on perdrait les autres champs (color, etc.).
      const { data } = await api.put(`/projects/${project.id}`, {
        ...project,
        name: newName
      });

      // 4. Mise à jour du state avec .map() :
      //    On parcourt tous les projets, on remplace celui dont l'id correspond,
      //    on garde les autres tels quels.
      setProjects(prev => prev.map(p => p.id === project.id ? data : p));
    } catch (err) {
      setError(handleAxiosError(err));
    } finally {
      setSaving(false);
    }
  }

  // ===== DELETE — Supprimer un projet =====
  async function deleteProject(id: string) {
    // 1. Confirmation native (suppression = action destructrice)
    //    confirm() retourne un boolean
    if (!confirm('Êtes-vous sûr ?')) {
      return;
    }

    setSaving(true);
    setError(null);

    try {
      // 2. DELETE /projects/:id — pas de body, pas de réponse à parser
      await api.delete(`/projects/${id}`);

      // 3. Mise à jour du state avec .filter() :
      //    On garde tous les projets SAUF celui dont l'id correspond
      setProjects(prev => prev.filter(p => p.id !== id));
    } catch (err) {
      setError(handleAxiosError(err));
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className={styles.loading}>Chargement...</div>;

  return (
    <div className={styles.layout}>
      <Header
        title="TaskFlow"
        onMenuClick={() => setSidebarOpen(p => !p)}
        userName={authState.user?.name}
        onLogout={() => dispatch({ type: 'LOGOUT' })}
      />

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

            {/* Affichage CONDITIONNEL du message d'erreur */}
            {error && <div className={styles.error}>{error}</div>}
          </div>

          {/* Liste des projets avec boutons rename/delete */}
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
